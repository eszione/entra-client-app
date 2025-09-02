require('dotenv').config();
const { ConfidentialClientApplication } = require('@azure/msal-node');

const clientConfig = {
    auth: {
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        authority: `https://login.microsoftonline.com/${process.env.TENANT_ID}`
    }
};

const cca = new ConfidentialClientApplication(clientConfig);

async function getAccessToken() {
    const clientCredentialRequest = {
        scopes: [process.env.SCOPE],
    };

    try {
        const response = await cca.acquireTokenByClientCredential(clientCredentialRequest);
        console.log('Access token acquired successfully');
        console.log('Token expires at:', new Date(response.expiresOn));
        return response.accessToken;
    } catch (error) {
        console.error('Error acquiring token:', error);
        throw error;
    }
}

async function main() {
    try {
        const token = await getAccessToken();
        console.log('Token acquired, ready to make API calls');
        
        // Example: Make a call to Microsoft Graph
        const response = await fetch('https://graph.microsoft.com/v1.0/applications', {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('API call successful, found', data.value?.length || 0, 'applications');
        } else {
            console.error('API call failed:', response.status, response.statusText);
        }
    } catch (error) {
        console.error('Application error:', error.message);
    }
}

main();