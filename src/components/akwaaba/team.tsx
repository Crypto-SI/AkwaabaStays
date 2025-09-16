import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const teamMembers = [
  {
    name: 'Breezy Bignose',
    role: 'Founder & Visionary',
    bio: 'Pioneering the future of decentralized real estate with flair.',
    image: PlaceHolderImages.find(img => img.id === 'team-member-1'),
  },
  {
    name: 'Uncle Fancy',
    role: 'Head of Design',
    bio: 'Crafting the signature aesthetic of Akwaaba Stays.',
    image: PlaceHolderImages.find(img => img.id === 'team-member-2'),
  },
  {
    name: 'Uncle Gordon',
    role: 'Chief Financial Officer',
    bio: 'Ensuring financial strategy aligns with our long-term vision.',
    image: PlaceHolderImages.find(img => img.id === 'team-member-3'),
  },
  {
    name: 'Doasyoulike Leonard',
    role: 'Head of Community',
    bio: 'Building a vibrant and engaged community of owners and guests.',
    image: PlaceHolderImages.find(img => img.id === 'team-member-4'),
  },
];

const partners = [
  PlaceHolderImages.find(img => img.id === 'partner-logo-1'),
  PlaceHolderImages.find(img => img.id === 'partner-logo-2'),
  PlaceHolderImages.find(img => img.id === 'partner-logo-3'),
  PlaceHolderImages.find(img => img.id === 'partner-logo-4'),
].filter(Boolean);

const Team = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Team & Advisors</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A blend of local expertise and global vision.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center shadow-lg bg-card">
              <CardHeader>
                {member.image && (
                  <div className="relative mx-auto h-32 w-32">
                    <Image
                      src={member.image.imageUrl}
                      alt={member.image.description}
                      fill
                      className="rounded-full object-cover border-4 border-accent"
                      sizes="128px"
                      data-ai-hint={member.image.imageHint}
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-bold font-headline">{member.name}</h3>
                <p className="text-accent font-semibold">{member.role}</p>
                <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-20">
            <p className="text-center text-sm uppercase tracking-widest text-muted-foreground">Our Partners & Backers</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                {partners.map((logo, index) => logo ? (
                    <div key={index} className="relative h-12 w-32 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                        <Image src={logo.imageUrl} alt={logo.description} layout="fill" objectFit="contain" data-ai-hint={logo.imageHint} />
                    </div>
                ): null)}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
