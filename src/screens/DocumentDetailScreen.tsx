import { useNavigate, useParams } from 'react-router-dom';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { getDemoDocument } from '@/data/demoDocuments';
import { DocumentScreen } from '@/screens/DocumentScreen';

type DocumentDetailScreenProps = {
  documentId?: string;
};

export const DocumentDetailScreen = ({ documentId }: DocumentDetailScreenProps) => {
  const navigate = useNavigate();
  const { id = '' } = useParams<{ id: string }>();
  const resolvedId = documentId ?? id;
  const document = getDemoDocument(resolvedId);

  if (!document) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
        <h1 className="text-[22px] leading-[28px] font-black text-[#0D2742]">
          Документ не найден
        </h1>
        <p className="text-[14px] leading-[20px] font-extrabold text-[#5E6A7A]">
          В демо доступны только локальные тестовые документы.
        </p>
        <AnimatedPressable
          onClick={() => navigate('/home', { replace: true })}
          className="rounded-[18px] bg-[#176BC6] px-8 py-3"
        >
          <span className="text-[14px] leading-[20px] font-black text-white">Вернуться</span>
        </AnimatedPressable>
      </div>
    );
  }

  return <DocumentScreen document={document} />;
};
