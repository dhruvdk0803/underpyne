export interface AssessmentFormData {
  agencySize: string;
  clientVolume: string;
  serviceFocus: string;
  revenueRange: string;
  automationUsage: string;
  devResources: string;
  bottleneck: string;
  maturity: {
    automation: number;
    reporting: number;
    tooling: number;
    predictability: number;
  };
  name: string;
  email: string;
  role: string;
  urgency: string;
}

export interface StepProps {
  formData: AssessmentFormData;
  setFormData: React.Dispatch<React.SetStateAction<AssessmentFormData>>;
  onNext?: () => void;
  onPrev?: () => void;
  onSubmit?: () => void;
}