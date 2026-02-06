import { 
  Zap, 
  Shield, 
  Clock, 
  ThumbsUp, 
  Leaf, 
  HeadphonesIcon 
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast Response',
    description: 'Emergency cleaning services with rapid response for urgent situations.',
  },
  {
    icon: Shield,
    title: 'Fully Insured',
    description: 'Complete peace of mind with our comprehensive insurance coverage.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book at your convenience with our easy online scheduling system.',
  },
  {
    icon: ThumbsUp,
    title: 'Satisfaction Guaranteed',
    description: 'Not happy? We\'ll re-clean at no additional cost.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'We use environmentally safe products that are gentle yet effective.',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Our team is always available to assist with your cleaning needs.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Cleaning Magic?
          </h2>
          <p className="text-muted-foreground">
            We're not just cleaners — we're your partners in creating 
            healthy, beautiful spaces you'll love.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6"
            >
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 mb-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;