import { 
  Hero,
  SobreOEvento,
  Cronograma,
  KeynoteSection
} from "./components";

export default function Home() {
  return (
    <div>
      <Hero />
      <SobreOEvento />
      <Cronograma />
      <KeynoteSection />
    </div>
  );
}