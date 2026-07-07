import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BlogService } from './blog/blog.service';
import { TestimonialsService } from './testimonials/testimonials.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const blogService = app.get(BlogService);
  const testimonialsService = app.get(TestimonialsService);

  console.log('🌱 Seeding blog and testimonial data...');

  // 1. Seed Testimonials (5)
  const testimonials = [
    {
      name: 'Yassine A.',
      role: 'Urban Commuter',
      content: 'The quality exceeded my expectations. The e-bike is powerful, comfortable, and perfect for commuting through Casablanca traffic.',
      initial: 'YA',
      tag: 'E-Bike',
      date: 'Il y a 2 jours',
      active: true,
    },
    {
      name: 'Sara M.',
      role: 'Professional',
      content: 'Fast delivery and excellent customer service. Highly recommended. The city classic is perfect for my everyday ride to the office.',
      initial: 'SM',
      tag: 'Achat',
      date: 'Il y a 1 semaine',
      active: true,
    },
    {
      name: 'Hamza K.',
      role: 'Cycling Enthusiast',
      content: 'My mountain bike handles every trail effortlessly. The gear transitions are smooth and the frame is exceptionally solid. Truly premium quality.',
      initial: 'HK',
      tag: 'VTT',
      date: 'Il y a 3 jours',
      active: true,
    },
    {
      name: 'Sofia T.',
      role: 'Student',
      content: 'Excellent service and advisor team. They helped me pick the perfect folding bike for university commutes. Compact and very light.',
      initial: 'ST',
      tag: 'Conseil',
      date: 'Il y a 5 jours',
      active: true,
    },
    {
      name: 'Karim B.',
      role: 'Adventure Rider',
      content: 'Bought cycling accessories and spare parts. High quality, official manufacturer warranty, and very quick shipping across Morocco.',
      initial: 'KB',
      tag: 'Accessoires',
      date: 'Hier',
      active: true,
    },
  ];

  for (const t of testimonials) {
    try {
      await testimonialsService.create(t);
      console.log(`✅ Testimonial for ${t.name} created.`);
    } catch (e) {
      console.error(`❌ Failed to create testimonial for ${t.name}:`, e.message);
    }
  }

  // 2. Seed Blog Posts (8)
  const blogs = [
    {
      title: 'Guide d\'entretien pour votre vélo et E-Bike',
      category: 'Entretien',
      content: 'Maintenir votre vélo ou e-bike en bon état est essentiel pour votre sécurité et la longévité de l\'appareil. Dans ce guide, nous abordons le nettoyage de la chaîne, le réglage des dérailleurs, la pression des pneus et le soin de la batterie pour les vélos électriques...',
      excerpt: 'Apprenez les gestes simples pour prolonger la durée de vie de votre vélo.',
      imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Expert Pickalty',
      tags: ['entretien', 'sécurité', 'guide'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Les 5 meilleurs vélos et E-Bikes pour la ville en 2026',
      category: 'Nouveautés',
      content: 'Le marché de la mobilité urbaine évolue rapidement. Nous avons testé et sélectionné les 5 modèles les plus performants pour vos trajets quotidiens cette année, en nous basant sur le confort de conduite, l\'autonomie électrique et la maniabilité...',
      excerpt: 'Découvrez notre sélection des meilleurs modèles pour affronter la jungle urbaine.',
      imageUrl: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Redac Pickalty',
      tags: ['2026', 'comparatif', 'urbain'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Comment optimiser l\'autonomie de votre batterie E-Bike',
      category: 'Conseils',
      content: 'L\'autonomie est souvent la préoccupation principale des utilisateurs d\'e-bikes. Saviez-vous que votre cadence de pédalage, le mode d\'assistance utilisé et même la pression de vos pneus influencent directement la distance de votre trajet ? Voici nos astuces...',
      excerpt: 'Ne tombez plus jamais en panne de batterie grâce à nos conseils de pro.',
      imageUrl: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Expert Pickalty',
      tags: ['batterie', 'autonomie', 'astuces'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Sécurité routière à vélo : les règles à connaître au Maroc',
      category: 'Sécurité',
      content: 'Circuler à vélo ou e-bike en ville demande une vigilance particulière. Port du casque recommandé, éclairage avant/arrière obligatoire pour la nuit, respect des distances de sécurité... Faisons le point sur les règles indispensables pour rouler sereinement...',
      excerpt: 'Roulez en toute sécurité et protégez-vous ainsi que les autres usagers de la route.',
      imageUrl: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Sécurité Pickalty',
      tags: ['sécurité', 'prévention', 'ville'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Pourquoi choisir le vélo électrique pour vos trajets quotidiens ?',
      category: 'Lifestyle',
      content: 'Économique, écologique et bénéfique pour la santé, le vélo électrique transforme nos habitudes. Au-delà du gain de temps dans les embouteillages, c\'est un mode de déplacement qui allie sport léger, liberté et confort sans effort excessif...',
      excerpt: 'Découvrez les avantages insoupçonnés de passer au vélo à assistance électrique.',
      imageUrl: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Redac Pickalty',
      tags: ['lifestyle', 'écologie', 'e-bike'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Test complet : Le Pickalty Urban E-Bike X1 à l\'épreuve',
      category: 'Tests',
      content: 'Nous avons testé en profondeur le tout nouveau Pickalty X1. Son moteur de 250W, son cadre en aluminium léger et sa batterie intégrée de 36V en font-ils le compagnon urbain idéal ? Lisez notre avis détaillé après une semaine d\'utilisation intensive...',
      excerpt: 'Performances, confort et autonomie : le verdict complet sur le Pickalty X1.',
      imageUrl: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Testeur Pickalty',
      tags: ['test', 'x1', 'nouveauté'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Les accessoires indispensables pour rouler en hiver',
      category: 'Accessoires',
      content: 'Le cyclisme hivernal demande un équipement approprié. Des gants thermiques, des garde-boues efficaces, un éclairage puissant et des vêtements imperméables de haute visibilité : voici notre sélection d\'accessoires pour continuer à pédaler sous la pluie et le vent...',
      excerpt: 'Équipez-vous pour affronter le froid et l\'humidité en toute sécurité.',
      imageUrl: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Expert Pickalty',
      tags: ['hiver', 'accessoires', 'sécurité'],
      publishDate: new Date().toISOString().split('T')[0],
    },
    {
      title: 'Histoire et évolution de la bicyclette urbaine',
      category: 'Culture',
      content: 'De la draisienne historique aux vélos cargo et électriques contemporains, comment la bicyclette a-t-elle façonné nos villes et nos modes de vie ? Une rétrospective historique passionnante sur le moyen de transport le plus efficace et le plus écologique jamais conçu...',
      excerpt: 'Une plongée dans le temps à la découverte de l\'histoire de la bicyclette.',
      imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800',
      status: 'Published',
      author: 'Culture Pickalty',
      tags: ['histoire', 'culture', 'bicyclette'],
      publishDate: new Date().toISOString().split('T')[0],
    },
  ];

  for (const b of blogs) {
    try {
      await blogService.create(b);
      console.log(`✅ Blog "${b.title}" created.`);
    } catch (e) {
      console.error(`❌ Failed to create blog "${b.title}":`, e.message);
    }
  }

  console.log('✨ Blog and testimonial seeding completed!');
  await app.close();
}

bootstrap();
