import React from "react";
import { Button } from "@shopify/shop-minis-react";
import { Sparkles, Clock, Target, Gift, ArrowRight, Zap, Star, CheckCircle } from "lucide-react";

interface IntroPageProps {
  onStart: () => void;
}

const IntroPageComponent: React.FC<IntroPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* CTA Button at Top - Not sticky */}
      <div className="bg-white/90 border-b border-gray-100">
        <div className="p-4 max-w-md mx-auto">
          <Button
            variant="default"
            onClick={onStart}
            className="w-full h-14 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02]"
          >
            <Zap className="w-5 h-5" />
            Započni Quiz Odmah
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pb-8">
        {/* Modern Hero section */}
        <div className="text-center py-12">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-xl opacity-60"></div>
            <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-4xl font-black mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent leading-tight">
            AI Shopping Assistant
          </h1>

          <p className="text-gray-600 text-lg font-medium max-w-xs mx-auto">
            Pronađite savršene proizvode za vaš stil u samo 2 minuta
          </p>
        </div>

        {/* Modern Features Grid */}
        <div className="grid grid-cols-1 gap-4 mb-10">
          <div className="relative overflow-hidden bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900">AI Preporuke</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Personalizovani proizvodi bazirani na vašem ukusu
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900">2 Minuta</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Samo 6 kratkih pitanja do savršenih rezultata
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Gift className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900">Ekskluzivne Ponude</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Specijalni popusti na preporučene proizvode
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How it works - Modern Style */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-10">
          <h2 className="font-bold text-xl mb-5 text-center text-gray-900">Kako Funkcioniše</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg shadow-blue-500/30">
                1
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">Odgovorite na Pitanja</div>
                <div className="text-sm text-gray-600">O vašem stilu i preferencijama</div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg shadow-purple-500/30">
                2
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">AI Analizira</div>
                <div className="text-sm text-gray-600">Vaše odgovore i pronalazi podudaranja</div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg shadow-green-500/30">
                3
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">Dobijte Preporuke</div>
                <div className="text-sm text-gray-600">Top proizvodi samo za vas</div>
              </div>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Trust Section - Modern */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-8 mb-6">
            <div className="text-center">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">10k+</div>
              <div className="text-xs font-medium text-gray-600 uppercase tracking-wider">Korisnika</div>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">4.8</div>
              <div className="text-xs font-medium text-gray-600 uppercase tracking-wider">Ocjena</div>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">95%</div>
              <div className="text-xs font-medium text-gray-600 uppercase tracking-wider">Zadovoljnih</div>
            </div>
          </div>

          {/* Star Rating Display */}
          <div className="flex justify-center items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i <= 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
              />
            ))}
          </div>

          <p className="text-xs text-gray-500">
            Pridružite se hiljadama zadovoljnih kupaca
          </p>
        </div>

        {/* Bottom CTA - Secondary */}
        <div className="pb-4">
          <Button
            variant="secondary"
            onClick={onStart}
            className="w-full h-12 text-sm font-medium rounded-xl"
          >
            Započni Shopping Journey →
          </Button>
        </div>
      </div>
    </div>
  );
};

export const IntroPage = React.memo(IntroPageComponent);