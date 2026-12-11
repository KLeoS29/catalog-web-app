# Product Catalog Web App

## Tech Stack

| Tech | Purpose |
| --- | --- |
| React and TypeScript | Frontend |
| Vite | Build tool |
| Tailwind CSS and LESS | Styling |
| React Router | Client-side routing |
| Axios | Frontend REST API |
| Node.js and JavaScript | Backend |
| Express.js | Backend REST API |
| MySQL | Database |

## Requirements

- Node.js v22 and npm.
- MySQL8 Community Edition.

Check the installed versions:

```powershell
node --version
npm --version
mysql --version
```

## Installation and Setup

### Get the source and install dependencies

Clone the repository, then install the frontend and backend dependencies in
their separate folders:

```powershell
git clone https://github.com/KLeoS29/catalog-web-app.git
Push-Location frontend
npm install
Pop-Location
Push-Location backend
npm install
Pop-Location
```

### Install and start MySQL

Install MySQL8 Community Edition from the official MySQL distribution or,
on Windows with WinGet, run:

```powershell
winget install --id Oracle.MySQL --exact --source winget --interactive
```

Complete the MySQL Server configuration wizard: choose a standalone server,
enable TCP/IP on port `3306`, configure a Windows service named `MySQL84`, and
set a root password. Start it from Windows Services or in PowerShell as admin:

```powershell
Start-Service -Name MySQL84
```

### Add the MySQL client to PATH on Windows

To run `mysql` from PowerShell, add the folder containing `mysql.exe` to your
user PATH:

1. Search Windows for **Edit environment variables for your account** and open it.
2. Under **User variables**, select `Path`, then choose **Edit**.
3. Choose **New** and add:

   ```text
   C:\Program Files\MySQL\MySQL Server 8.4\bin
   ```

   If MySQL was installed in a different location or version, use its `bin`
   folder containing `mysql.exe`.
4. Confirm each dialog, close PowerShell, and open a new PowerShell window.
5. Verify that the client is available:

   ```powershell
   mysql --version
   ```

### Initialize the database and application account

From the project root, run the supplied database script:

```powershell
mysql --user=root --password --execute="source backend/database/init.sql"
```

Create database user. Replace the example password with your password:

```powershell
$userSql = @"
CREATE USER 'catalog_app'@'127.0.0.1' IDENTIFIED BY 'replace-with-your-password';
GRANT SELECT, INSERT, UPDATE, DELETE ON product_catalog.* TO 'catalog_app'@'127.0.0.1';
"@
mysql --user=root --password --execute="$userSql"
```

MySQL 8 authentication is configured to use TLS. Find the server data
directory, which contains the generated `ca.pem` certificate:

```powershell
mysql --user=root --password --batch --skip-column-names --execute="SHOW VARIABLES LIKE 'datadir';"
```

Copy the backend environment template and edit the values for your local
MySQL installation:

```powershell
Copy-Item .\backend\.env.example .\backend\.env
```

Set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`. Set
`DB_SSL_CA` to the absolute path of the MySQL server's `ca.pem` file, using
forward slashes if convenient, for example:

```text
DB_SSL_CA=C:/ProgramData/MySQL/MySQL Server 8.4/Data/ca.pem
```

The API verifies this CA over TLS; it does not enable public-key retrieval on
an unencrypted connection. Keep `backend/.env` private and do not commit it.

## Running the Application Locally

Ensure MySQL is running and `backend/.env` is configured. Start each
application in a separate PowerShell terminal from the project root.

### Start the backend

```powershell
Set-Location backend
npm run dev
```

The Express API listens on `http://127.0.0.1:3000`.

### Start the frontend

```powershell
Set-Location frontend
npm run dev -- --host 127.0.0.1
```

The Vite development server proxies `/api` requests to the local backend.
Open [http://127.0.0.1:5173](http://127.0.0.1:5173) in a browser.

### Build the frontend

```powershell
Set-Location frontend
npm run build
```