# Glitter

A social messaging app with 6+ features of twitter including notification, authentication, follow/unfollow, like, comment/reply and posting built using Nextjs framework.

## Tech Stack
* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Database & ORM:** Prisma with MongoDB
* **Authentication:** NextAuth 

## Prerequisites
* Node.js 20+
* npm / yarn / pnpm
* A running MongoDB database instance (atlas)

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Twishha-Soni/Glitter.git
   cd Glitter
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Copy the example file and fill in your credentials:
   ```bash
   cp example.env .env
   ```

   | Variable | Description | Example |
   | :--- | :--- | :--- |
   | `DATABASE_URL` | Connection string for your database | `mongodb+srv://<db-user-name>:<password>@<cluster-name>.mongodb.net/<db-name>` |
   | `AUTH_SECRET` | Secret key for signing auth tokens | `your-super-secret-key` |

4. **Run database migrations:**
   ```bash
   npx prisma db push
   ```

5. **Start the server:**

    ***For Developement:***

   ```bash
   npm run dev
   ```

   ***For Production:***

   ```bash
   npm run build && npm start
   ```

   The application will available at `http://localhost:3000`.
   The API will be available at `http://localhost:3000/api`.