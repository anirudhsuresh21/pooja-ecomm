require('dotenv').config({ path: 'backend/.env' });
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const panditCollection = mongoose.connection.db.collection('pandits');
  await panditCollection.updateMany({}, {
    $set: {
      videos: [
        {
          title: 'Maha Rudrabhishek Vidhi at Kashi Temple',
          url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
          duration: '12:45 min',
          thumbnail: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80'
        },
        {
          title: 'Griha Pravesh Vastu Pooja Mantras',
          url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
          duration: '08:20 min',
          thumbnail: 'https://images.unsplash.com/photo-1545232979-fbf678888b64?w=600&q=80'
        },
        {
          title: 'Shri Satyanarayan Katha Recitation Sample',
          url: 'https://ik.imagekit.io/poojabandhar/sample-video.mp4',
          duration: '15:10 min',
          thumbnail: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?w=600&q=80'
        }
      ]
    }
  });
  console.log('Pandits video thumbnails successfully updated in MongoDB!');
  process.exit(0);
}).catch(console.error);
