import { useParams } from 'react-router-dom';
import SageEthereal from '../templates/SageEthereal';
import TerracottaBold from '../templates/TerracottaBold';
import ChampagneRoyal from '../templates/ChampagneRoyal';

export default function TemplateViewer() {
  const { id } = useParams();

  switch (id) {
    case 'sage-ethereal':
      return <SageEthereal />;
    case 'terracotta-bold':
      return <TerracottaBold />;
    case 'champagne-royal':
      return <ChampagneRoyal />;
    default:
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800">Template Not Found</h2>
            <p className="text-gray-500 mt-2">The requested template '{id}' does not exist.</p>
          </div>
        </div>
      );
  }
}
