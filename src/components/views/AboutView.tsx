import Card from '../Card';
import { useExperienceStore } from '../../store/useExperienceStore';

export default function AboutView() {
  const { meta } = useExperienceStore();

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-8 sm:p-12">
        <div className="border-l-4 border-gold pl-6 mb-8">
          <h2 className="text-3xl sm:text-4xl font-semibold text-deep-navy mb-2">
            About
          </h2>
          <p className="text-ocean-blue font-medium">Alex Morgan</p>
        </div>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            {meta.onSecondary}
          </p>
          
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-off-white rounded-lg">
              <h3 className="text-sm uppercase tracking-wide text-gray-500 mb-2">Role</h3>
              <p className="text-deep-navy font-medium">Full-Stack Developer</p>
            </div>
            <div className="p-4 bg-off-white rounded-lg">
              <h3 className="text-sm uppercase tracking-wide text-gray-500 mb-2">Focus</h3>
              <p className="text-deep-navy font-medium">Web Development & Data Solutions</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
