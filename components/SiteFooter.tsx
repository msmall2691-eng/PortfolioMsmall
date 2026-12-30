import { Container } from './ui';
import { footer } from '@/content/site';

export function SiteFooter({ footage = false }: { footage?: boolean }) {
  return (
    <footer className="border-t border-white/10 bg-[#02060b] pt-7 pb-10">
      <Container className="flex flex-wrap justify-between gap-2 text-[12.5px] text-neutral-500">
        <span>{footer.left}</span>
        <span>{footer.right}</span>
      </Container>
      {footage ? (
        <Container className="pt-1.5 text-[12.5px] text-neutral-500">
          <span>{footer.footage}</span>
        </Container>
      ) : null}
    </footer>
  );
}
