# Pokemon Catalog by Categories - React native & Expo Go

An academic project originally developed in Android Studio
and later adapted to React Native using Expo.

The application uses Node.js and Express.js to implement
a REST API that connects the mobile frontend to a MySQL
database through HTTP requests.

## Requirements
-Node Js <br>
-MySQL server (database engine) <br>
-Expo Go (or an emulation alternative)<br>
-React native<br>

## Execution

### 1.- Database 
Execute the `db.sql` inside the databse engine (MySQL) and configure 
the credentials inside `db.js`.

### 2.- Backend
Once you have the credentials, you have to execute 
the API port, execute in terminal:

```bash
cd api 
npm install 
node server.js
```

The server will run in port 3000 (specified on the file).

### 3.- Frontend
On the App.js, configure the API URL with the computer's local IP 
address (if youre using an emulator, use the running server IP), 
and execute in terminal:

```bash
cd PersonajesClase
npm install
npx expo start -c
```

Make sure the mobile device and the computer are connected to the 
same network, then scan the QR code using Expo Go.

### 4.- Evidence Screenshots

<p align="center">
  <img src="layout_1.jpeg" width="220">
  <img src="layout_2.jpeg" width="220">
  <img src="layout_3.jpeg" width="220">
</p>


