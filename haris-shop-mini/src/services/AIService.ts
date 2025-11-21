/**
 * AI Service za preporuke proizvoda
 *
 * NAPOMENA: Ovo je mock implementacija koja vraća test podatke.
 * Za produkciju, zamijeniti sa pravim pozivima ka:
 * 1. Shopify Storefront API ili GraphQL API za dohvaćanje proizvoda
 * 2. AI/ML modelu za rangiranje proizvoda (npr. OpenAI, custom model, itd.)
 *
 * Integracija sa Shopify API:
 * - Koristiti useProductSearch ili usePopularProducts hook iz @shopify/shop-minis-react
 * - Ili direktno pozvati Storefront API sa fetch (dodati domene u manifest.json)
 */

interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  comparePrice?: number;
  matchScore: number;
  matchReasons: string[];
  rating?: number;
  reviewCount?: number;
  badge?: string;
  url?: string;
  variantId?: string;
  vendor?: string;
  tags?: string[];
}

interface QuizAnswers {
  style?: string;
  budget?: number;
  occasion?: string;
  size?: string;
  color?: string;
  material?: string;
}

// Mock baza proizvoda sa tagovima za matching
const mockProducts = [
  {
    id: "prod_1",
    variantId: "var_1",
    title: "Casual Cotton T-Shirt",
    description:
      "Udobna pamučna majica savršena za svakodnevno nošenje. Premium kvalitet, održiva proizvodnja.",
    image: "https://via.placeholder.com/400x400/4A90E2/FFFFFF?text=Cotton+Tee",
    price: 29.99,
    comparePrice: 39.99,
    vendor: "EcoWear",
    tags: ["casual", "cotton", "everyday", "neutral", "s", "m", "l", "xl"],
    rating: 4.5,
    reviewCount: 234,
    badge: "Bestseller",
  },
  {
    id: "prod_2",
    variantId: "var_2",
    title: "Professional Business Suit",
    description:
      "Elegantno odijelo za poslovne prilike. Moderni kroj, vrhunski materijali.",
    image:
      "https://via.placeholder.com/400x400/2C3E50/FFFFFF?text=Business+Suit",
    price: 299.99,
    comparePrice: 399.99,
    vendor: "Executive Style",
    tags: ["formal", "work", "wool", "dark", "m", "l", "xl"],
    rating: 4.8,
    reviewCount: 89,
    badge: "Premium",
  },
  {
    id: "prod_3",
    variantId: "var_3",
    title: "Sport Performance Jacket",
    description:
      "Lagana sportska jakna sa naprednom ventilacijom. Idealna za trening i outdoor aktivnosti.",
    image:
      "https://via.placeholder.com/400x400/F39C12/FFFFFF?text=Sport+Jacket",
    price: 79.99,
    comparePrice: 99.99,
    vendor: "ActiveGear",
    tags: ["sporty", "sport", "synthetic", "bright", "s", "m", "l"],
    rating: 4.6,
    reviewCount: 156,
    badge: "New",
  },
  {
    id: "prod_4",
    variantId: "var_4",
    title: "Trendy Party Dress",
    description:
      "Moderna haljina savršena za večernje izlaske. Jedinstveni dizajn koji privlači pažnju.",
    image: "https://via.placeholder.com/400x400/E74C3C/FFFFFF?text=Party+Dress",
    price: 89.99,
    comparePrice: 119.99,
    vendor: "Glamour Fashion",
    tags: ["trendy", "party", "mixed", "bright", "xs", "s", "m"],
    rating: 4.7,
    reviewCount: 201,
    badge: "Trending",
  },
  {
    id: "prod_5",
    variantId: "var_5",
    title: "Everyday Comfort Jeans",
    description:
      "Klasične traperice sa stretch materialom za maksimalnu udobnost tokom cijelog dana.",
    image:
      "https://via.placeholder.com/400x400/3498DB/FFFFFF?text=Comfort+Jeans",
    price: 59.99,
    comparePrice: undefined,
    vendor: "DenimCo",
    tags: ["casual", "everyday", "cotton", "dark", "m", "l", "xl", "xxl"],
    rating: 4.4,
    reviewCount: 445,
  },
  {
    id: "prod_6",
    variantId: "var_6",
    title: "Wool Winter Sweater",
    description:
      "Topli vuneni džemper idealan za hladne dane. Ručno rađen, prirodni materijali.",
    image:
      "https://via.placeholder.com/400x400/95A5A6/FFFFFF?text=Wool+Sweater",
    price: 119.99,
    comparePrice: 149.99,
    vendor: "Cozy Knits",
    tags: ["casual", "everyday", "wool", "neutral", "m", "l", "xl"],
    rating: 4.9,
    reviewCount: 78,
    badge: "Eco-Friendly",
  },
  {
    id: "prod_7",
    variantId: "var_7",
    title: "Active Yoga Pants",
    description:
      "Elastične yoga pantalone sa visokim strukom. Savršene za vježbanje i casual stil.",
    image: "https://via.placeholder.com/400x400/9B59B6/FFFFFF?text=Yoga+Pants",
    price: 45.99,
    comparePrice: 55.99,
    vendor: "FlexFit",
    tags: ["sporty", "sport", "synthetic", "dark", "xs", "s", "m", "l"],
    rating: 4.3,
    reviewCount: 312,
  },
  {
    id: "prod_8",
    variantId: "var_8",
    title: "Pastel Summer Blouse",
    description:
      "Lagana ljetna bluza u pastelnim bojama. Prozračna i elegantna.",
    image:
      "https://via.placeholder.com/400x400/FFE4E1/000000?text=Summer+Blouse",
    price: 34.99,
    comparePrice: 44.99,
    vendor: "Summer Breeze",
    tags: ["trendy", "everyday", "cotton", "pastel", "s", "m", "l"],
    rating: 4.5,
    reviewCount: 167,
    badge: "Sale",
  },
];

/**
 * Funkcija za izračunavanje match score-a između odgovora i proizvoda
 */
function calculateMatchScore(
  answers: QuizAnswers,
  productTags: string[]
): number {
  let score = 0;
  let maxScore = 0;

  // Style matching (weight: 25%)
  if (answers.style) {
    maxScore += 25;
    if (productTags.includes(answers.style)) {
      score += 25;
    }
  }

  // Budget matching (weight: 30%)
  if (answers.budget !== undefined) {
    maxScore += 30;
    // Proizvod je u budžetu ako je cijena manja ili jednaka
    const product = mockProducts.find((p) => productTags === p.tags);
    if (product && product.price <= answers.budget) {
      // Skalirati score na osnovu koliko je cijena blizu budžeta
      const budgetRatio = product.price / answers.budget;
      score += 30 * (0.5 + budgetRatio * 0.5); // 50-100% score zavisno od cijene
    }
  }

  // Occasion matching (weight: 20%)
  if (answers.occasion) {
    maxScore += 20;
    if (productTags.includes(answers.occasion)) {
      score += 20;
    }
  }

  // Size matching (weight: 10%)
  if (answers.size) {
    maxScore += 10;
    if (productTags.includes(answers.size)) {
      score += 10;
    }
  }

  // Color matching (weight: 10%)
  if (answers.color) {
    maxScore += 10;
    if (productTags.includes(answers.color)) {
      score += 10;
    }
  }

  // Material matching (weight: 5%)
  if (answers.material) {
    maxScore += 5;
    if (productTags.includes(answers.material)) {
      score += 5;
    }
  }

  return maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
}

/**
 * Generira razloge podudaranja na osnovu odgovora
 */
function generateMatchReasons(
  answers: QuizAnswers,
  productTags: string[]
): string[] {
  const reasons: string[] = [];

  if (answers.style && productTags.includes(answers.style)) {
    const styleLabels: Record<string, string> = {
      casual: "Casual stil",
      formal: "Formalan stil",
      sporty: "Sportski stil",
      trendy: "Trendy stil",
    };
    reasons.push(styleLabels[answers.style] || answers.style);
  }

  if (answers.occasion && productTags.includes(answers.occasion)) {
    const occasionLabels: Record<string, string> = {
      everyday: "Za svakodnevno",
      work: "Za posao",
      party: "Za zabavu",
      sport: "Za sport",
    };
    reasons.push(occasionLabels[answers.occasion] || answers.occasion);
  }

  if (answers.size && productTags.includes(answers.size)) {
    reasons.push(`Veličina ${answers.size.toUpperCase()}`);
  }

  if (answers.color && productTags.includes(answers.color)) {
    const colorLabels: Record<string, string> = {
      neutral: "Neutralne boje",
      bright: "Jarke boje",
      dark: "Tamne boje",
      pastel: "Pastelne boje",
    };
    reasons.push(colorLabels[answers.color] || answers.color);
  }

  if (answers.material && productTags.includes(answers.material)) {
    const materialLabels: Record<string, string> = {
      cotton: "Pamuk",
      synthetic: "Sintetika",
      wool: "Vuna",
      mixed: "Kombinovani materijal",
    };
    reasons.push(materialLabels[answers.material] || answers.material);
  }

  if (answers.budget !== undefined) {
    const product = mockProducts.find((p) => p.tags === productTags);
    if (product && product.price <= answers.budget) {
      reasons.push(`U budžetu ($${answers.budget})`);
    }
  }

  return reasons;
}

/**
 * Glavna funkcija za dobijanje preporuka
 *
 * TODO za produkciju:
 * 1. Zamijeniti mock podatke sa Shopify API pozivom
 * 2. Implementirati pravi AI scoring (OpenAI, custom model)
 * 3. Dodati personalizaciju na osnovu korisničke historije
 * 4. Implementirati A/B testiranje različitih algoritama
 */
export async function getRecommendations(
  answers: QuizAnswers
): Promise<Product[]> {
  // Simulacija API poziva
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // TODO: Za produkciju, ovdje pozvati Shopify Storefront API
  // const response = await fetch('https://your-store.myshopify.com/api/2024-01/graphql', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'X-Shopify-Storefront-Access-Token': 'your-token'
  //   },
  //   body: JSON.stringify({
  //     query: PRODUCTS_QUERY,
  //     variables: { tags: [...], first: 20 }
  //   })
  // });

  // Rangiraj proizvode na osnovu match score-a
  const scoredProducts = mockProducts.map((product) => {
    const matchScore = calculateMatchScore(answers, product.tags);
    const matchReasons = generateMatchReasons(answers, product.tags);

    return {
      ...product,
      matchScore,
      matchReasons,
      url: `#product-${product.id}`, // TODO: Zamijeniti sa pravim URL-om
    };
  });

  // Sortiraj po match score-u i vrati top 5
  const recommendations = scoredProducts
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)
    .filter((p) => p.matchScore > 0); // Filtriraj proizvode sa 0 score-om

  // Ako nema dovoljno podudaranja, dodaj popularne proizvode
  if (recommendations.length < 3) {
    const popular = scoredProducts
      .filter((p) => !recommendations.find((r) => r.id === p.id))
      .sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0))
      .slice(0, 3 - recommendations.length)
      .map((p) => ({
        ...p,
        matchScore: Math.max(p.matchScore, 30), // Minimalni score za popularne
        matchReasons: [...p.matchReasons, "Popularno"],
      }));

    recommendations.push(...popular);
  }

  return recommendations;
}

/**
 * Funkcija za dobijanje sličnih proizvoda (za "Možda će vas zanimati" sekciju)
 */
export async function getSimilarProducts(
  productId: string
): Promise<Product[]> {
  // TODO: Implementirati logiku za similar products
  await new Promise((resolve) => setTimeout(resolve, 500));

  return mockProducts
    .filter((p) => p.id !== productId)
    .slice(0, 3)
    .map((p) => ({
      ...p,
      matchScore: Math.floor(Math.random() * 30 + 50),
      matchReasons: ["Slično"],
    }));
}
