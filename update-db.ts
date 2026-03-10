import Database from "better-sqlite3";

const db = new Database("database.sqlite");

const seedSettings = [
    ['whatsapp', 'https://wa.me/5492901479940?text=Hola!%20Solicito%20información%20sobre%20el%20servicio%20técnico'],
    ['instagram', 'https://www.instagram.com/ismael.lera?igsh=MTBuYWNjbHl5YzZoeg%3D%3D'],
    ['tiktok', 'https://www.tiktok.com/@isgodlera'],
    ['booking_url', 'https://www.tuturno.io/blessedgodestudio?professionalId=67bfa99f214db19d35deec7e'],
    ['hero_video', 'https://cdn.pixabay.com/video/2020/07/30/45679-446371885_large.mp4'],
    ['hero_title', 'ISGOD | BLESSED GOD STUDIO'],
    ['hero_subtitle', 'Experiencia de Grooming & Estilo Curada por Aldo Ismael Lera'],
    ['vision_image', 'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=1000'],
    ['social_post_1', 'https://images.pexels.com/photos/1453005/pexels-photo-1453005.jpeg?auto=compress&cs=tinysrgb&w=600'],
    ['social_post_2', 'https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=600'],
    ['social_post_3', 'https://images.pexels.com/photos/3998429/pexels-photo-3998429.jpeg?auto=compress&cs=tinysrgb&w=600'],
    ['social_post_4', 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600'],
    ['social_post_5', 'https://images.pexels.com/photos/897262/pexels-photo-897262.jpeg?auto=compress&cs=tinysrgb&w=600'],
    ['social_post_6', 'https://images.pexels.com/photos/3356170/pexels-photo-3356170.jpeg?auto=compress&cs=tinysrgb&w=600'],
    ['social_tagline', 'Creatividad sin límites. Perfeccionamos cada detalle para superar tus expectativas.'],
    ['studio_video', 'https://cdn.pixabay.com/video/2020/07/30/45680-446371891_large.mp4'],
    ['address', 'Hipólito Yrigoyen 1855, V9410 Ushuaia, Tierra del Fuego'],
    ['google_maps_embed', 'https://maps.app.goo.gl/84eHMC9PvHTofVa57']
];

const updateSetting = db.prepare('UPDATE settings SET value = ? WHERE key = ?');

seedSettings.forEach(([key, value]) => {
    updateSetting.run(value, key);
    console.log(`Updated ${key}`);
});

console.log("Database update complete.");
