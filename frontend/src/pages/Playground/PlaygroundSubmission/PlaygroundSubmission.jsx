// import React, { useContext } from 'react'
// import axios from 'axios';


// const languageCodeMap = {
//     cpp: 54,
//     py: 92,
//     js: 93,
//     java:91
// }

// export const getSubmission = async(tokenId, callback) => {
//     const options = {
//         method: 'GET',
//         url: `https://judge0-ce.p.rapidapi.com/submissions/${tokenId}`,
//         params: {
//             base64_encoded: 'true',
//             fields: '*'
//         },
//         headers: {
//             'x-rapidapi-key': '1b213a0092msheb8952bb20b1f04p15aff7jsnda44cd0d1a51',
//             'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
//             'Content-Type': 'application/json'
//         }
//     };

//     try {
//         const response = await axios.request(options);
//         const result = response.data
//         return result;
//     } catch (error) {
//         callback({
//             apiStatus: "error", 
//             message: JSON.stringify(error)
//         })
//     }
// }
// export const playgroundSubmission = async({code, language, callback, stdin}) => {
    
//     const options = {
//         method: 'POST',
//         url: 'https://judge0-ce.p.rapidapi.com/submissions',
//         params: {
//             base64_encoded: 'true',
//             wait: 'false',
//             fields: '*'
//         },
//         headers: {
//             'x-rapidapi-key': '1b213a0092msheb8952bb20b1f04p15aff7jsnda44cd0d1a51',
//             'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
//             'Content-Type': 'application/json'
//         },
//         data: JSON.stringify(
//                 {
//                 language_id: languageCodeMap[language],
//                 source_code: btoa(code),
//                 stdin: btoa(stdin)
//             }
//         )
//     };

//     try {
//         callback({apiStatus: "Loading..."})
//         const response = await axios.request(options);
//         const result = response.data
//         const tokenId = response.data.token
//         let statusCode = 1
//         let apiSubmissionResult;
//         while (statusCode === 1 || statusCode === 2) {
//             try {
//                 apiSubmissionResult = await getSubmission(tokenId);
//                 statusCode = apiSubmissionResult.status.id
//             }

//             catch (error) {
//                 callback({ apiStatus: "error", message: JSON.stringify(error) })
//                 return;
//             }
//         }
//         if (apiSubmissionResult) {
//             callback({ apiStatus: "success", data: apiSubmissionResult})
//         }
//     } catch (error) {
//         callback({ apiStatus: "error", message: JSON.stringify(error) })
//     }
// } 

// =====================================================
// export const playgroundSubmission = async ({ code, language, callback, stdin }) => {
//     const options = {
//         method: 'POST',
//         url: 'https://judge0-ce.p.rapidapi.com/submissions',
//         params: {
//             base64_encoded: 'true',
//             wait: 'false',
//             fields: '*'
//         },
//         headers: {
//             'x-rapidapi-key': '1b213a0092msheb8952bb20b1f04p15aff7jsnda44cd0d1a51',
//             'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
//             'Content-Type': 'application/json'
//         },
//         data: { // Note: axios handles JSON.stringify automatically
//             language_id: languageCodeMap[language],
//             source_code: btoa(code),
//             stdin: btoa(stdin || "")
//         }
//     };

//     try {
//         callback({ apiStatus: "loading" }); // Lowercase to match your Editor component
//         const response = await axios.request(options);
//         const tokenId = response.data.token;
        
//         let statusCode = 1;
//         let apiSubmissionResult;

//         while (statusCode === 1 || statusCode === 2) {
//             // CRITICAL: Wait 2 seconds before polling again
//             await new Promise(resolve => setTimeout(resolve, 2000));
            
//             apiSubmissionResult = await getSubmission(tokenId, callback);
//             statusCode = apiSubmissionResult.status.id;
//         }

//         callback({ apiStatus: "success", data: apiSubmissionResult });
//     } catch (error) {
//         callback({ apiStatus: "error", message: JSON.stringify(error) });
//     }
// };
import axios from 'axios';

// OneCompiler specific language codes
const languageMap = {
    cpp: "cpp",
    py: "python",
    js: "javascript",
    java: "java"
};

/**
 * Executes code using the OneCompiler API.
 * Ensure you have subscribed to the "Free" plan on RapidAPI first.
 */
export const playgroundSubmission = async ({ code, language, callback, stdin }) => {
    const selectedLang = languageMap[language] || "cpp";

    const options = {
        method: 'POST',
        url: 'https://onecompiler-apis.p.rapidapi.com/api/v1/run',
        headers: {
            // Replace with your actual RapidAPI Key
            'x-rapidapi-key': '1b213a0092msheb8952bb20b1f04p15aff7jsnda44cd0d1a51',
            'x-rapidapi-host': 'onecompiler-apis.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        data: {
            language: selectedLang,
            stdin: stdin || "",
            files: [
                {
                    name: `main.${language === 'py' ? 'py' : language}`,
                    content: code
                }
            ]
        }
    };

    try {
        callback({ apiStatus: "loading" });

        const response = await axios.request(options);
        const result = response.data;

        // OneCompiler returns results in a flat structure: stdout, stderr, exception
        const formattedData = {
            status: { id: result.exception ? 4 : 3 }, // 3 = Success, 4 = Error
            stdout: btoa(result.stdout || ""),
            stderr: btoa(result.stderr || result.exception || "")
        };

        callback({ apiStatus: "success", data: formattedData });
    } catch (error) {
        let message = "API Error";
        if (error.response?.status === 403) {
            message = "Please Subscribe to the FREE plan on RapidAPI first.";
        } else if (error.response?.status === 429) {
            message = "Daily limit (100 runs) reached.";
        }
        
        callback({ 
            apiStatus: "error", 
            message: message 
        });
    }
};