import { CardHeader } from './ui/card';
import { Headline } from './ui/headline';
import { Text } from './ui/text';

interface CardHeaderFormProps {
  title: string;
  description: string;
}

export function CardHeaderForm({ title, description }: CardHeaderFormProps) {
  return (
    <CardHeader className="flex flex-col text-center">
      <Headline variant="black" size="lg" className="w-full justify-center">
        {title}
      </Headline>
      <Text variant="body">{description}</Text>
    </CardHeader>
  );
}
