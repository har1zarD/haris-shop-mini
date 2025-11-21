import React from "react";
import { Button, Card } from "@shopify/shop-minis-react";
import { Sparkles, Clock, Target, Gift } from "lucide-react";

interface IntroPageProps {
  onStart: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 p-4">
      <div className="max-w-md mx-auto pt-12">
        {/* Hero section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Shopping Assistant
          </h1>

          <p className="text-gray-600 text-lg">
            Pronađite savršene proizvode prilagođene vašem stilu!
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">
                  Personalizovane preporuke
                </h3>
                <p className="text-xs text-gray-600">
                  AI analizira vaše odgovore za najbolje rezultate
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Brz quiz od 2 minuta</h3>
                <p className="text-xs text-gray-600">
                  Samo 6 pitanja do savršenih proizvoda
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Gift className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Ekskluzivne ponude</h3>
                <p className="text-xs text-gray-600">
                  Specijalne cijene za preporučene proizvode
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* How it works */}
        <Card className="p-5 mb-8">
          <h2 className="font-bold text-lg mb-3">Kako funkcioniše?</h2>
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                1
              </div>
              <p className="text-sm text-gray-700">
                Odgovorite na kratka pitanja o vašem stilu
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                2
              </div>
              <p className="text-sm text-gray-700">
                AI analizira vaše preferencije
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                3
              </div>
              <p className="text-sm text-gray-700">
                Dobijte personalizovane preporuke proizvoda
              </p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="space-y-3">
          <Button
            variant="default"
            onClick={onStart}
            className="w-full min-h-[56px] text-base font-semibold shadow-lg"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Započni Quiz
          </Button>

          <p className="text-xs text-center text-gray-500">
            Bez obaveze • 100% besplatno • Rezultati za 2 minuta
          </p>
        </div>

        {/* Trust badges */}
        <div className="mt-8 pt-8 border-t">
          <div className="flex justify-center items-center gap-6 text-gray-400">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-700">10k+</div>
              <div className="text-xs">Korisnika</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-700">4.8★</div>
              <div className="text-xs">Ocjena</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-700">95%</div>
              <div className="text-xs">Zadovoljnih</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
