# Shared Utilities

This folder contains shared utilities and functions that can be used across different parts of the Mechconnect monorepo.

## Files

- `api.js` - Common API functions for interacting with the Django backend
- `index.js` - Main entry point that exports all shared utilities
- `package.json` - Package configuration for the shared module

## Usage

### In React Web (frontend-web)

```javascript
import { getHello, checkBackendHealth } from '../shared/api.js';

// Use the shared function
const data = await getHello();
console.log(data.message);
```

### In React Native (frontend-mobile)

```javascript
import { getHello, checkBackendHealth } from '../shared/api.js';

// Use the shared function
const data = await getHello();
console.log(data.message);
```

## Available Functions

- `getHello(baseUrl?)` - Fetch hello message from backend
- `apiRequest(endpoint, options?, baseUrl?)` - Generic API request helper
- `checkBackendHealth(baseUrl?)` - Check if backend is reachable
- `API_CONFIG` - Configuration object with endpoints and settings