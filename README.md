To-Do List API (Express)

Project sederhana: To-Do List API menggunakan Express.js. Data disimpan sementara di array in-memory.

Cara menjalankan:

1) Pastikan dependencies terinstall. Jika belum, jalankan dari folder proyek (.vscode) atau dari root:

npm install express

2) Menjalankan server:

npm start

atau langsung:

node API.js

3) Menjalankan tes otomatis (opsional):

npm test

Endpoint:

POST /tasks      -> membuat tugas baru (body: { title, description })
GET /tasks       -> melihat semua tugas
GET /tasks/:id   -> melihat tugas berdasarkan id
PUT /tasks/:id   -> update tugas (body: { title?, description?, completed? })
DELETE /tasks/:id-> menghapus tugas

Catatan:
- Data disimpan di memori (array). Restart server akan menghapus semua data.
- Skrip test menggunakan `fetch` global yang tersedia pada Node 18+. Jika Node versi lama, jalankan upgrade atau gunakan axios.
