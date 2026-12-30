import React from 'react';
import LegalModal from './legal/LegalModal';
import PrivacyContent from './legal/PrivacyContent';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => (
  <LegalModal isOpen={isOpen} onClose={onClose} title="Datenschutzerklärung / Privacy Policy">
    {(lang) => <PrivacyContent lang={lang} />}
  </LegalModal>
);

export default PrivacyPolicyModal;
