# EcoFind

Link to original repository: https://github.com/R3Q4/EF

## Requirements

- Node.js
- MySQL

## Setup Instructions

### Backend

1. In the `/server` directory, install the required node modules

```bat
npm install


```
2. Create .env
```bat
FRONTEND_URL = http://localhost:5000

GOOGLE_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent
GOOGLE_API_KEY= 

Fill in EMAIL_USER using the email you want to use to send verification message 
Fill in EMAIL_PASS using API from google keys
EMAIL_USER = 
EMAIL_PASS = 

JWT_SECRET=

```

3. Use the following code to generate the JWT_SECRET using the windows command prompt and copy the result into the `.env` file.
```bat
python -c "import secrets; print(secrets.token_hex(32))"
```


4. Start the application

```bat
node server.js
```
### Frontend

1. In the `/client` directory, install the required node modules

```bat
npm install
```

2. Start the application

```bat
npm start
```

### Database Setup

1. Install MySQL locally

2. Create a new database

3. Import the schema:
   ```bash
   mysql -u root -p ecofind < server/config/schema.sql

4. In the `/server` directory, create .env

5. Add the following env variables
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=database name

## File Structure

```text

├── Client                        # Front-end code
│    ├── assets                       # Logo image
│    ├── components                   # Boundary classes helper  
│    ├── pages                        # Boundary classes
├── Server                        # Back-end code
│    ├── config                       # Database configuration
│    ├── controller                   # Controller Classes
│    ├── dao                          # Data access
│    ├── data                         # Static data
│    ├── images                       # Images used in website
│    ├── middleware                   # Verification of account type
│    ├── service                      # Main logic   
│    ├── routes                       # Connects front-end to back-end   
│    ├── tests                        # Testing
│    └── utilities                    # Helper classes
├── .gitignore
└── README.md

```
