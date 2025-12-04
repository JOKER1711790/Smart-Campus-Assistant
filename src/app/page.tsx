import ChatInterface from '@/components/chat-interface';
import InfoCards from '@/components/info-cards';

export default function Home() {
  return (
    <div className="grid h-screen w-full grid-cols-1 lg:grid-cols-[1fr_400px]">
      <ChatInterface />
      <InfoCards />
    </div>
  );
}
