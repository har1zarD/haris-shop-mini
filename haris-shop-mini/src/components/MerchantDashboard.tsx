import React, { useState } from "react";
import { Button, Card } from "@shopify/shop-minis-react";
import { Plus, Edit2, Trash2, Save, X, Settings, Eye } from "lucide-react";

interface Question {
  id: string;
  type: "multiple-choice" | "slider" | "image-selection";
  question: string;
  description: string;
  options?: Array<{
    value: string;
    label: string;
    image?: string;
  }>;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  defaultValue?: number;
}

interface MerchantDashboardProps {
  questions: Question[];
  onQuestionsUpdate: (questions: Question[]) => void;
  onViewSwitch: () => void;
}

/**
 * Merchant Dashboard za upravljanje kvizom
 * Omogućava dodavanje, editovanje i brisanje pitanja
 */
export const MerchantDashboard: React.FC<MerchantDashboardProps> = ({
  questions,
  onQuestionsUpdate,
  onViewSwitch,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Question | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newQuestion, setNewQuestion] = useState<Partial<Question>>({
    type: "multiple-choice",
    question: "",
    description: "",
    options: [{ value: "", label: "" }],
  });

  // Započni editovanje pitanja
  const startEdit = (question: Question) => {
    setEditingId(question.id);
    setEditForm({ ...question });
  };

  // Sačuvaj promjene
  const saveEdit = () => {
    if (!editForm) return;

    const updated = questions.map((q) => (q.id === editForm.id ? editForm : q));
    onQuestionsUpdate(updated);
    setEditingId(null);
    setEditForm(null);
  };

  // Otkaži editovanje
  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  // Obriši pitanje
  const deleteQuestion = (id: string) => {
    if (window.confirm("Da li ste sigurni da želite obrisati ovo pitanje?")) {
      const filtered = questions.filter((q) => q.id !== id);
      onQuestionsUpdate(filtered);
    }
  };

  // Dodaj novo pitanje
  const addNewQuestion = () => {
    if (!newQuestion.question || !newQuestion.description) {
      alert("Molimo unesite pitanje i opis");
      return;
    }

    const question: Question = {
      id: `q_${Date.now()}`,
      type: newQuestion.type as Question["type"],
      question: newQuestion.question,
      description: newQuestion.description,
      options: newQuestion.options || [],
      min: newQuestion.min,
      max: newQuestion.max,
      step: newQuestion.step,
      unit: newQuestion.unit,
      defaultValue: newQuestion.defaultValue,
    };

    onQuestionsUpdate([...questions, question]);
    setIsAddingNew(false);
    setNewQuestion({
      type: "multiple-choice",
      question: "",
      description: "",
      options: [{ value: "", label: "" }],
    });
  };

  // Dodaj opciju za novo pitanje
  const addOption = () => {
    setNewQuestion({
      ...newQuestion,
      options: [...(newQuestion.options || []), { value: "", label: "" }],
    });
  };

  // Ažuriraj opciju za novo pitanje
  const updateOption = (
    index: number,
    field: "value" | "label",
    value: string
  ) => {
    const options = [...(newQuestion.options || [])];
    options[index] = { ...options[index], [field]: value };
    setNewQuestion({ ...newQuestion, options });
  };

  // Ukloni opciju
  const removeOption = (index: number) => {
    const options = newQuestion.options?.filter((_, i) => i !== index);
    setNewQuestion({ ...newQuestion, options });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Merchant Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Upravljajte pitanjima za AI Quiz
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4 text-center">
            <div className="text-3xl font-bold text-blue-600">
              {questions.length}
            </div>
            <div className="text-sm text-gray-600">Ukupno pitanja</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-3xl font-bold text-green-600">
              {questions.filter((q) => q.type === "multiple-choice").length}
            </div>
            <div className="text-sm text-gray-600">Multiple choice</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-3xl font-bold text-purple-600">
              {questions.filter((q) => q.type === "image-selection").length}
            </div>
            <div className="text-sm text-gray-600">Image selection</div>
          </Card>
        </div>

        {/* Add new question button */}
        {!isAddingNew && (
          <Button
            variant="default"
            onClick={() => setIsAddingNew(true)}
            className="w-full mb-6 h-12 flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Dodaj novo pitanje
          </Button>
        )}

        {/* Add new question form */}
        {isAddingNew && (
          <Card className="p-6 mb-6 border-2 border-blue-200 bg-blue-50/50">
            <h3 className="font-bold text-lg mb-4">Novo pitanje</h3>

            {/* Tip pitanja */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tip pitanja
              </label>
              <select
                value={newQuestion.type}
                onChange={(e) =>
                  setNewQuestion({
                    ...newQuestion,
                    type: e.target.value as Question["type"],
                  })
                }
                className="w-full p-2 border rounded-lg"
              >
                <option value="multiple-choice">Multiple Choice</option>
                <option value="slider">Slider</option>
                <option value="image-selection">Image Selection</option>
              </select>
            </div>

            {/* Pitanje */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pitanje
              </label>
              <input
                type="text"
                value={newQuestion.question || ""}
                onChange={(e) =>
                  setNewQuestion({ ...newQuestion, question: e.target.value })
                }
                className="w-full p-2 border rounded-lg"
                placeholder="Unesite pitanje..."
              />
            </div>

            {/* Opis */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opis
              </label>
              <input
                type="text"
                value={newQuestion.description || ""}
                onChange={(e) =>
                  setNewQuestion({
                    ...newQuestion,
                    description: e.target.value,
                  })
                }
                className="w-full p-2 border rounded-lg"
                placeholder="Unesite opis..."
              />
            </div>

            {/* Opcije za multiple choice i image selection */}
            {(newQuestion.type === "multiple-choice" ||
              newQuestion.type === "image-selection") && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Opcije
                </label>
                {newQuestion.options?.map((option, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={option.value}
                      onChange={(e) =>
                        updateOption(index, "value", e.target.value)
                      }
                      className="flex-1 p-2 border rounded-lg"
                      placeholder="Vrijednost"
                    />
                    <input
                      type="text"
                      value={option.label}
                      onChange={(e) =>
                        updateOption(index, "label", e.target.value)
                      }
                      className="flex-1 p-2 border rounded-lg"
                      placeholder="Labela"
                    />
                    {newQuestion.type === "image-selection" && (
                      <input
                        type="text"
                        value={option.image || ""}
                        onChange={(e) => {
                          const options = [...(newQuestion.options || [])];
                          options[index] = {
                            ...options[index],
                            image: e.target.value,
                          };
                          setNewQuestion({ ...newQuestion, options });
                        }}
                        className="flex-1 p-2 border rounded-lg"
                        placeholder="URL slike"
                      />
                    )}
                    <Button
                      variant="destructive"
                      onClick={() => removeOption(index)}
                      className="px-3"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="secondary"
                  onClick={addOption}
                  className="mt-2"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Dodaj opciju
                </Button>
              </div>
            )}

            {/* Slider settings */}
            {newQuestion.type === "slider" && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min
                  </label>
                  <input
                    type="number"
                    value={newQuestion.min || 0}
                    onChange={(e) =>
                      setNewQuestion({
                        ...newQuestion,
                        min: parseInt(e.target.value),
                      })
                    }
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max
                  </label>
                  <input
                    type="number"
                    value={newQuestion.max || 100}
                    onChange={(e) =>
                      setNewQuestion({
                        ...newQuestion,
                        max: parseInt(e.target.value),
                      })
                    }
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Step
                  </label>
                  <input
                    type="number"
                    value={newQuestion.step || 1}
                    onChange={(e) =>
                      setNewQuestion({
                        ...newQuestion,
                        step: parseInt(e.target.value),
                      })
                    }
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jedinica
                  </label>
                  <input
                    type="text"
                    value={newQuestion.unit || ""}
                    onChange={(e) =>
                      setNewQuestion({ ...newQuestion, unit: e.target.value })
                    }
                    className="w-full p-2 border rounded-lg"
                    placeholder="$, kg, cm..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default vrijednost
                  </label>
                  <input
                    type="number"
                    value={newQuestion.defaultValue || 50}
                    onChange={(e) =>
                      setNewQuestion({
                        ...newQuestion,
                        defaultValue: parseInt(e.target.value),
                      })
                    }
                    className="w-full p-2 border rounded-lg"
                  />
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button
                variant="default"
                onClick={addNewQuestion}
                className="flex-1"
              >
                <Save className="w-4 h-4 mr-2" />
                Dodaj pitanje
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setIsAddingNew(false);
                  setNewQuestion({
                    type: "multiple-choice",
                    question: "",
                    description: "",
                    options: [{ value: "", label: "" }],
                  });
                }}
              >
                <X className="w-4 h-4 mr-2" />
                Otkaži
              </Button>
            </div>
          </Card>
        )}

        {/* Questions list */}
        <div className="space-y-4">
          <h2 className="font-bold text-lg text-gray-900">Postojeća pitanja</h2>

          {questions.map((question, index) => (
            <Card key={question.id} className="p-4">
              {editingId === question.id ? (
                // Edit mode
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editForm?.question || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, question: e.target.value })
                    }
                    className="w-full p-2 border rounded-lg font-semibold"
                  />
                  <input
                    type="text"
                    value={editForm?.description || ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm!, description: e.target.value })
                    }
                    className="w-full p-2 border rounded-lg text-sm"
                  />

                  <div className="flex gap-2">
                    <Button
                      variant="default"
                      onClick={saveEdit}
                      className="flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Sačuvaj
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={cancelEdit}
                      className="flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Otkaži
                    </Button>
                  </div>
                </div>
              ) : (
                // View mode
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded">
                          {question.type}
                        </span>
                        <span className="text-xs text-gray-500">
                          Pitanje #{index + 1}
                        </span>
                      </div>
                      <h3 className="font-semibold text-lg">
                        {question.question}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {question.description}
                      </p>

                      {/* Prikaz opcija */}
                      {question.options && question.options.length > 0 && (
                        <div className="mt-3">
                          <p className="text-xs font-medium text-gray-500 mb-2">
                            Opcije:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {question.options.map((opt, i) => (
                              <span
                                key={i}
                                className="text-xs px-2 py-1 bg-gray-100 rounded"
                              >
                                {opt.label}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="secondary"
                        onClick={() => startEdit(question)}
                        className="p-2"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => deleteQuestion(question.id)}
                        className="p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Info sekcija */}
        <Card className="mt-8 p-6 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <Settings className="w-5 h-5 text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900">
                Napomene za integraciju
              </h3>
              <ul className="text-sm text-blue-800 mt-2 space-y-1">
                <li>• Pitanja se trenutno čuvaju u lokalnom state-u</li>
                <li>
                  • Za produkciju, povezati sa Shopify Admin API ili custom
                  backend
                </li>
                <li>
                  • Koristiti Shopify Metafields za čuvanje quiz konfiguracije
                </li>
                <li>• Implementirati webhook za sinhronizaciju promjena</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
