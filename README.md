# Microsoft Entra Client Credentials Flow

Node.js application demonstrating Microsoft Entra (Azure AD) client credentials flow.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure your Azure AD app in `.env`:
   - `CLIENT_ID`: Your app registration client ID
   - `CLIENT_SECRET`: Your app registration client secret
   - `TENANT_ID`: Your Azure AD tenant ID
   - `SCOPE`: API scope (default: Microsoft Graph)

3. Run the application:
   ```bash
   npm start
   ```

## Azure AD App Registration

Ensure your app registration has:
- Client secret configured
- Required API permissions granted
- Admin consent provided (for application permissions)