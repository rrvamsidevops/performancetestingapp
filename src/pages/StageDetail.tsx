import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Save, HelpCircle, FlaskConical } from "lucide-react";
import { PERFORMANCE_STAGES } from "../data/performanceStages";
import { PHASE_QUESTIONNAIRES } from "../data/phaseQuestionnaires";
import { TEST_TYPE_QUESTIONNAIRES, type TestType } from "../data/testTypeQuestionnaires";
import { useState } from "react";
import type { Question } from "../data/phaseQuestionnaires";
import { useRun } from "../context/RunContext";

export default function StageDetail() {
  const { id } = useParams<{ id: string }>();
  const stage = PERFORMANCE_STAGES.find((s) => s.id === id);
  const baseQuestionnaire = PHASE_QUESTIONNAIRES.find((q) => q.phaseId === id);
  
  const [selectedTestType, setSelectedTestType] = useState<TestType | "">("");
  const [formData, setFormData] = useState<Record<string, string | string[]>>({});
  const [savedMessage, setSavedMessage] = useState(false);

  if (!stage) {
    return (
      <div className="flex h-full items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-slate-900">Stage not found</h2>
          <Link to="/" className="mt-4 inline-block text-sky-600 hover:text-sky-700">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const testTypeQuestionnaire = selectedTestType
    ? TEST_TYPE_QUESTIONNAIRES.find((q) => q.testType === selectedTestType)
    : null;

  const activeQuestionnaire = testTypeQuestionnaire || baseQuestionnaire;

  const handleInputChange = (questionId: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSave = () => {
    // Mock save functionality - in production, this would save to backend
    console.log("Saving form data:", { testType: selectedTestType, responses: formData });
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  const renderQuestion = (question: Question) => {
    const value = formData[question.id] || "";

    switch (question.type) {
      case "text":
      case "number":
      case "date":
        return (
          <input
            type={question.type}
            value={value as string}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            placeholder={question.placeholder}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        );

      case "textarea":
        return (
          <textarea
            value={value as string}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            placeholder={question.placeholder}
            rows={4}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        );

      case "select":
        return (
          <select
            value={value as string}
            onChange={(e) => handleInputChange(question.id, e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          >
            <option value="">Select an option...</option>
            {question.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case "radio":
        return (
          <div className="space-y-2">
            {question.options?.map((opt) => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name={question.id}
                  value={opt}
                  checked={value === opt}
                  onChange={(e) => handleInputChange(question.id, e.target.value)}
                  className="h-4 w-4 text-sky-600 focus:ring-sky-500"
                />
                <span className="text-sm text-slate-700">{opt}</span>
              </label>
            ))}
          </div>
        );

      case "multiselect":
        const selectedValues = (value as string[]) || [];
        return (
          <div className="space-y-2">
            {question.options?.map((opt) => (
              <label key={opt} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  value={opt}
                  checked={selectedValues.includes(opt)}
                  onChange={(e) => {
                    const newValues = e.target.checked
                      ? [...selectedValues, opt]
                      : selectedValues.filter((v) => v !== opt);
                    handleInputChange(question.id, newValues);
                  }}
                  className="h-4 w-4 rounded text-sky-600 focus:ring-sky-500"
                />
                <span className="text-sm text-slate-700">{opt}</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  // Run-specific metrics for this stage (if any)
  const { selectedRun } = useRun();
  const stageRun = selectedRun?.stages?.find((s) => s.stageId === stage.id);

  return (
    <div className="p-6 lg:p-8">
      {/* Back Button */}
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>

      {/* Stage Header */}
      <div className="glass-panel mb-8 rounded-3xl p-8">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
              Phase {stage.id}
            </span>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">{stage.title}</h1>
            <p className="mt-4 text-slate-600">{stage.description}</p>
          </div>
          {stageRun && (
            <div className="text-right">
              <div className="text-sm font-semibold">{stageRun.metrics.throughput} r/s</div>
              <div className="text-xs text-slate-500">Errors: {stageRun.metrics.errors}</div>
              <div className="mt-2 text-xs text-slate-500">Latency p50/p90: {stageRun.metrics.latency.p50}/{stageRun.metrics.latency.p90} ms</div>
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Purpose</p>
            <p className="mt-2 text-sm text-slate-700">{stage.purpose}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Accountability
            </p>
            <p className="mt-2 text-sm text-slate-700">{stage.accountability}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Deliverable
            </p>
            <p className="mt-2 text-sm text-slate-700">{stage.deliverable}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Status</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {stage.status} - {stage.progress}%
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-500"
              style={{ width: `${stage.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Test Type Selector */}
      <div className="glass-panel mb-8 rounded-3xl p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-violet-100">
            <FlaskConical className="h-6 w-6 text-violet-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-slate-900">Select Performance Test Type</h2>
            <p className="mt-2 text-sm text-slate-600">
              Choose the specific testing methodology for this phase. Each test type has tailored questions.
            </p>
            <div className="mt-4">
              <select
                value={selectedTestType}
                onChange={(e) => {
                  setSelectedTestType(e.target.value as TestType | "");
                  setFormData({}); // Clear form data when switching types
                }}
                className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                <option value="">General Phase Questionnaire</option>
                {TEST_TYPE_QUESTIONNAIRES.map((q) => (
                  <option key={q.testType} value={q.testType}>
                    {q.testType}
                  </option>
                ))}
              </select>
              {testTypeQuestionnaire && (
                <p className="mt-3 text-sm text-slate-600">{testTypeQuestionnaire.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-900">
          {selectedTestType ? `${selectedTestType} Questionnaire` : "Phase Questionnaire"}
        </h2>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <Save className="h-4 w-4" />
          Save Progress
        </button>
      </div>

      {savedMessage && (
        <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
          ✓ Progress saved successfully {selectedTestType && `for ${selectedTestType}`}
        </div>
      )}

      {/* Questionnaire Sections */}
      {activeQuestionnaire ? (
        <div className="space-y-8">
          {activeQuestionnaire.sections.map((section, sectionIdx) => (
            <div key={sectionIdx} className="glass-panel rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-slate-900">{section.sectionTitle}</h3>
              <div className="mt-6 space-y-6">
                {section.questions.map((question) => (
                  <div key={question.id} className="space-y-3">
                    <label className="block">
                      <div className="flex items-start gap-2">
                        <span className="text-sm font-medium text-slate-900">
                          {question.question}
                          {question.required && <span className="text-rose-500 ml-1">*</span>}
                        </span>
                        {question.helperText && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-slate-400 cursor-help" />
                            <div className="invisible group-hover:visible absolute left-0 top-6 z-10 w-64 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg">
                              {question.helperText}
                            </div>
                          </div>
                        )}
                      </div>
                      {question.helperText && (
                        <p className="mt-1 text-xs text-slate-500">{question.helperText}</p>
                      )}
                    </label>
                    <div>{renderQuestion(question)}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-8 text-center">
          <p className="text-slate-600">No questionnaire available for this phase yet.</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 flex justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
        >
          <Save className="h-4 w-4" />
          Save & Continue
        </button>
      </div>
    </div>
  );
}
