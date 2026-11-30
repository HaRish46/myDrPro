import { GridLayout, SectionContainer } from "@/components/layout";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FEATURES } from "@/lib/constants/home";

export function Features() {
  return (
    <SectionContainer id="features">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What you can build</h2>
        <p className="mt-3 text-muted-foreground">Sample modules to get you started.</p>
      </div>
      <GridLayout cols={3} gap="lg">
        {FEATURES.map(({ title, description, icon: Icon }) => (
          <Card key={title} className="glass transition-transform hover:-translate-y-1">
            <CardHeader>
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-brand">
                <Icon className="h-5 w-5" />
              </div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </GridLayout>
    </SectionContainer>
  );
}
