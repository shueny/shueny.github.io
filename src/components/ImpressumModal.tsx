import React from 'react';
import LegalModal from './legal/LegalModal';
import ImpressumContent from './legal/ImpressumContent';

interface ImpressumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ImpressumModal: React.FC<ImpressumModalProps> = ({ isOpen, onClose }) => (
  <LegalModal isOpen={isOpen} onClose={onClose} title="Impressum">
    {(lang) => <ImpressumContent lang={lang} />}
  </LegalModal>
);

export default ImpressumModal;
