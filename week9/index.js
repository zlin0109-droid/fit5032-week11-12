import { onRequest } from "firebase-functions/v2/https";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { setGlobalOptions } from "firebase-functions/v2";
import admin from "firebase-admin";
import cors from "cors";

setGlobalOptions({ region: "australia-southeast1" });

admin.initializeApp();
const db = admin.firestore();

const corsHandler = cors({ origin: true });

export const getBooksCount = onRequest((req, res) => {
  corsHandler(req, res, async () => {
    try {
      const snapshot = await db.collection("books").get();
      res.status(200).send(snapshot.size.toString());
    } catch (error) {
      console.error("Error getting book count:", error);
      res.status(500).send("Error getting book count");
    }
  });
});

export const capitalizeBook = onDocumentCreated("books/{bookId}", async (event) => {
  const snap = event.data;
  const name = snap.data().name;
  await snap.ref.update({ name: name.toUpperCase() });
});

export const getAllBooks = onRequest((req, res) => {
  corsHandler(req, res, async () => {
    try {
      const snapshot = await db.collection("books").get();
      const books = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      res.status(200).json(books);
    } catch (error) {
      console.error("Error fetching books:", error);
      res.status(500).json({ error: "Failed to fetch books" });
    }
  });
});
