import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { CheckCircle2, ChevronRight, X, Trophy, TrendingUp, BookOpen } from 'lucide-react-native';
import { ProgressBar } from './ProgressBar';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const STEPS = [
  {
    title: 'What was your win today?',
    placeholder: 'Completed a major project milestone...',
    key: 'win',
    icon: Trophy,
  },
  {
    title: 'Experience Gained',
    placeholder: 'Learned to break complex tasks into smaller steps...',
    key: 'experience',
    icon: TrendingUp,
  },
  {
    title: 'Lesson Learned',
    placeholder: 'Planning ahead reduces stress and improves outcomes...',
    key: 'lesson',
    icon: BookOpen,
  },
];

interface EntryModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (win: string, experience: string, lesson: string) => void;
  theme: any;
}

export const EntryModal: React.FC<EntryModalProps> = ({ 
  visible, 
  onClose, 
  onSave, 
  theme 
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    win: '',
    experience: '',
    lesson: '',
  });

  const currentStepData = STEPS[currentStep - 1];
  const StepIcon = currentStepData.icon;

  const handleNext = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSave = () => {
    onSave(formData.win, formData.experience, formData.lesson);
    resetForm();
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({ win: '', experience: '', lesson: '' });
  };

  const handleClose = () => {
    onClose();
    resetForm();
  };

  const canProceed = () => {
    return formData[currentStepData.key].trim().length > 0;
  };

  const updateField = (value: string) => {
    setFormData(prev => ({ ...prev, [currentStepData.key]: value }));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>Daily Reflection</Text>
            <TouchableOpacity onPress={handleClose}>
              <X size={28} color={theme.text} />
            </TouchableOpacity>
          </View>

          {/* Progress Bar */}
          <ProgressBar currentStep={currentStep} totalSteps={3} theme={theme} />

          {/* Step Content */}
          <ScrollView style={styles.scrollContent}>
            <View style={[styles.stepHeader, { backgroundColor: theme.primary + '15' }]}>
              <StepIcon size={24} color={theme.primary} />
              <Text style={[styles.stepTitle, { color: theme.text }]}>
                {currentStepData.title}
              </Text>
            </View>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.bg,
                  color: theme.text,
                  borderColor: formData[currentStepData.key] ? theme.primary : theme.border,
                },
              ]}
              placeholder={currentStepData.placeholder}
              placeholderTextColor={theme.textSecondary}
              value={formData[currentStepData.key]}
              onChangeText={updateField}
              multiline
              autoFocus
            />
          </ScrollView>

          {/* Action Button */}
          <View style={styles.actionContainer}>
            <TouchableOpacity
              onPress={currentStep === 3 ? handleSave : handleNext}
              disabled={!canProceed()}
              style={[
                styles.actionButton,
                { backgroundColor: canProceed() ? theme.primary : theme.border },
              ]}
            >
              {currentStep === 3 ? (
                <>
                  <CheckCircle2 size={24} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Save Entry</Text>
                </>
              ) : (
                <>
                  <Text style={styles.actionButtonText}>Continue</Text>
                  <ChevronRight size={24} color="#FFFFFF" />
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingTop: 24,
    paddingBottom: 40,
    minHeight: '75%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  stepHeader: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
    flex: 1,
  },
  input: {
    borderRadius: 16,
    padding: 20,
    fontSize: 16,
    minHeight: 150,
    textAlignVertical: 'top',
    borderWidth: 2,
  },
  actionContainer: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  actionButton: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginHorizontal: 8,
  },
});