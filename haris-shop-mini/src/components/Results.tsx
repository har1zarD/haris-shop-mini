import React, { useEffect, useState, useCallback } from 'react';
import {
  Button,
  Card,
  Badge,
  Skeleton,
  useShopNavigation
} from '@shopify/shop-minis-react';
import { getRecommendations } from '../services/AIService';
import { RefreshCw, ShoppingCart, Eye, Star } from 'lucide-react';

interface ResultsProps {
  answers: Record<string, any>;
  onStartOver: () => void;
}

interface RecommendedProduct {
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

const ResultsComponent: React.FC<ResultsProps> = ({ answers, onStartOver }) => {
  const [products, setProducts] = useState<RecommendedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Shop Minis SDK hook za navigaciju
  const { navigateToProduct, navigateToCart } = useShopNavigation();

  useEffect(() => {
    // Pozovi AI servis da dobije preporuke
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const recommendations = await getRecommendations(answers);
        setProducts(recommendations);
      } catch (err) {
        setError('Greška pri učitavanju preporuka. Molimo pokušajte ponovo.');
        console.error('Error fetching recommendations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [answers]);

  // Handler za dodavanje u korpu
  const handleAddToCart = useCallback(async (product: RecommendedProduct) => {
    // Shop Minis ne omogućava direktno dodavanje u korpu iz Mini aplikacija
    // Umjesto toga, navigiramo do product stranice gdje korisnik može dodati proizvod
    // Ili možemo navigirati direktno do korpe

    // Navigacija do proizvoda sa GID formatom koji Shopify zahtijeva
    navigateToProduct({
      productId: `gid://shopify/Product/${product.id}`,
      productVariantId: product.variantId ? `gid://shopify/ProductVariant/${product.variantId}` : undefined
    });
  }, [navigateToProduct]);

  // Handler za pregled proizvoda
  const handleViewProduct = useCallback((product: RecommendedProduct) => {
    // Koristi Shop Minis SDK za navigaciju do proizvoda
    navigateToProduct({
      productId: `gid://shopify/Product/${product.id}`,
      productVariantId: product.variantId ? `gid://shopify/ProductVariant/${product.variantId}` : undefined
    });
  }, [navigateToProduct]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="space-y-4">
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
            <h2 className="text-xl font-bold mb-2">Analiziramo vaše odgovore...</h2>
            <p className="text-gray-600">AI kreira personalizovane preporuke samo za vas</p>
          </div>

          {/* Skeleton loaders */}
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-4">
                <Skeleton className="h-48 w-full mb-4" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-full mb-2" />
                <Skeleton className="h-3 w-2/3" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
        <Card className="p-6 text-center max-w-sm">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold mb-2">Ups, nešto nije u redu</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button
            variant="default"
            onClick={onStartOver}
            className="w-full min-h-[48px]"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Pokušaj ponovo
          </Button>
        </Card>
      </div>
    );
  }

  // Success state sa proizvodima
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Vaše preporuke</h1>
          <p className="text-gray-600 text-sm mt-1">
            Pronašli smo {products.length} proizvoda koji odgovaraju vašem ukusu
          </p>
        </div>

        {/* Match summary */}
        <div className="px-4 pb-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 flex items-center justify-between">
            <div className="flex items-center">
              <Star className="w-5 h-5 text-yellow-500 mr-2" />
              <span className="font-semibold text-sm">
                {products[0]?.matchScore || 95}% podudaranje
              </span>
            </div>
            <span className="text-xs text-gray-600">
              sa vašim preferencijama
            </span>
          </div>
        </div>
      </div>

      {/* Products list */}
      <div className="p-4 space-y-4">
        {products.map((product, index) => (
          <Card key={product.id} className="overflow-hidden">
            {/* Best match badge */}
            {index === 0 && (
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-3 py-1">
                ⭐ NAJBOLJE PODUDARANJE
              </div>
            )}

            {/* Match score bar */}
            <div className="h-1 bg-gray-200">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                style={{ width: `${product.matchScore}%` }}
              />
            </div>

            <div className="p-4">
              {/* Product image */}
              <div className="relative mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
                {product.badge && (
                  <Badge className="absolute top-2 right-2">
                    {product.badge}
                  </Badge>
                )}
                <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur rounded px-2 py-1">
                  <span className="text-xs font-semibold">
                    {product.matchScore}% match
                  </span>
                </div>
              </div>

              {/* Product info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-lg">{product.title}</h3>
                  {product.vendor && (
                    <p className="text-xs text-gray-500">{product.vendor}</p>
                  )}
                </div>

                <p className="text-sm text-gray-600 line-clamp-2">
                  {product.description}
                </p>

                {/* Match reasons */}
                <div className="flex flex-wrap gap-2">
                  {product.matchReasons?.slice(0, 3).map((reason, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      ✓ {reason}
                    </Badge>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">${product.price}</span>
                  {product.comparePrice && (
                    <>
                      <span className="text-gray-400 line-through text-sm">
                        ${product.comparePrice}
                      </span>
                      <Badge variant="destructive" className="text-xs">
                        -{Math.round((1 - product.price / product.comparePrice) * 100)}%
                      </Badge>
                    </>
                  )}
                </div>

                {/* Rating */}
                {product.rating && (
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating!)
                              ? 'text-yellow-500 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-600">
                      {product.rating} ({product.reviewCount} recenzija)
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                    variant="default"
                    onClick={() => handleAddToCart(product)}
                    className="min-h-[48px]"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    U korpu
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handleViewProduct(product)}
                    className="min-h-[48px]"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Detalji
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Footer actions */}
      <div className="sticky bottom-0 bg-white border-t p-4 space-y-3">
        <Button
          variant="secondary"
          onClick={onStartOver}
          className="w-full min-h-[48px]"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Ponovi kviz
        </Button>

        {/* Share section */}
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-2">Podijelite svoje rezultate</p>
          <div className="flex justify-center gap-2">
            <button className="p-2 bg-gray-100 rounded-full">
              <span className="text-xl">📱</span>
            </button>
            <button className="p-2 bg-gray-100 rounded-full">
              <span className="text-xl">💬</span>
            </button>
            <button className="p-2 bg-gray-100 rounded-full">
              <span className="text-xl">📧</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Results = React.memo(ResultsComponent);