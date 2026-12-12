import { Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TEMPLATE_REGISTRY } from '../data/templatesRegistry';
import StatusState from '../components/ui/StatusState';

export default function TemplateViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const TemplateComponent = TEMPLATE_REGISTRY[id];

  if (!TemplateComponent) {
    return (
      <StatusState
        title="Template Tidak Ditemukan"
        description={`Template dengan ID '${id}' belum tersedia.`}
        actionLabel="Kembali ke Beranda"
        onAction={() => navigate('/')}
      />
    );
  }

  return (
    <Suspense fallback={<StatusState title="Memuat Template..." loading />}>
      <TemplateComponent />
    </Suspense>
  );
}
