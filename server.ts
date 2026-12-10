import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Server-side proxy for Google Places API (New) so API keys are never exposed to client code
app.get('/api/google-reviews', async (req, res) => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const queryPlaceId =
    typeof req.query.placeId === 'string' ? req.query.placeId.trim() : '';
  const envPlaceId = process.env.GOOGLE_PLACE_ID?.trim() || '';
  const placeId = queryPlaceId || envPlaceId;

  if (!apiKey || !placeId || !/^[a-zA-Z0-9_\-]{1,128}$/.test(placeId)) {
    res.json({
      configured: false,
      source: 'demo_fallback',
      rating: 4.9,
      userRatingCount: 43,
      reviews: [],
      notice:
        'Showing supplied Google Business Profile summary (4.9/5 · 43 reviews). Configure GOOGLE_PLACES_API_KEY on the server and set Gold Gym’s verified Google Place ID in Owner Moderation to stream live Google reviews.',
    });
    return;
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'displayName,rating,userRatingCount,reviews,googleMapsUri',
      },
    });

    if (!response.ok) {
      res.json({
        configured: false,
        source: 'demo_fallback',
        rating: 4.9,
        userRatingCount: 43,
        reviews: [],
        notice:
          'Google Places API returned an unavailable status. Displaying supplied profile rating (4.9/5 · 43 reviews).',
      });
      return;
    }

    const data = (await response.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: Array<{
        rating?: number;
        text?: { text?: string };
        relativePublishTimeDescription?: string;
        authorAttribution?: { displayName?: string };
      }>;
    };

    const mappedReviews = Array.isArray(data.reviews)
      ? data.reviews.slice(0, 6).map((rev) => ({
          authorName: rev.authorAttribution?.displayName || 'Google Reviewer',
          rating: typeof rev.rating === 'number' ? rev.rating : 5,
          text: rev.text?.text || '',
          relativeTimeDescription: rev.relativePublishTimeDescription || '',
        }))
      : [];

    res.json({
      configured: true,
      source: 'google_places_api',
      rating: typeof data.rating === 'number' ? data.rating : 4.9,
      userRatingCount:
        typeof data.userRatingCount === 'number' ? data.userRatingCount : 43,
      googleMapsUri: data.googleMapsUri,
      reviews: mappedReviews,
    });
  } catch {
    res.json({
      configured: false,
      source: 'demo_fallback',
      rating: 4.9,
      userRatingCount: 43,
      reviews: [],
      notice:
        'Unable to reach Google Places API right now. Displaying supplied profile rating (4.9/5 · 43 reviews).',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gold Gym Gadag server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
