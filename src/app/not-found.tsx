import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="py-40 md:py-56">
      <Container>
        <h1 className="t-h1">This page could not be found.</h1>
        <p className="mt-8 max-w-md text-ink-soft">The link may be out of date. Go back to the collections or the home page.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/collections">View collections</Button>
          <Button href="/" variant="outline">
            Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
