import ChatInterface from '@/components/chat-interface';
import FileUpload from '@/components/file-upload';

export default function Home() {
  return (
    <div className="grid h-screen w-full grid-cols-1 lg:grid-cols-[1fr_400px]">
      <ChatInterface />
      <FileUpload />
    </div>
  );
}
