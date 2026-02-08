import { Container } from "@/components/container";
import FuzzyText from "@/components/fuzzy-text";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container>
      <Link href="/">
        <div className="flex min-h-screen w-[52rem] flex-col items-center justify-center p-4 text-center">
          <FuzzyText
            baseIntensity={0.2}
            hoverIntensity={0.4}
            enableHover={true}
          >
            404
          </FuzzyText>
          <FuzzyText
            baseIntensity={0.2}
            hoverIntensity={0.4}
            enableHover={true}
          >
            Not Found
          </FuzzyText>
        </div>
      </Link>
    </Container>
  );
}
