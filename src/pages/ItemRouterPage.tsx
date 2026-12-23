import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { EmptyState } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useVaultStore } from '../store/useVaultStore';
import { FileItemPage } from './FileItemPage';
import { LessonPage } from './LessonPage';
import { QuizPage } from './QuizPage';

export const ItemRouterPage: React.FC = () => {
  const { spaceSlug, itemSlug } = useParams();
  const navigate = useNavigate();
  const { vault } = useVaultStore();

  const space = vault.spaces.find((s) => s.slug === spaceSlug);
  const item = space ? vault.items.find((i) => i.spaceId === space.id && i.slug === itemSlug) : undefined;

  if (!space || !item) {
    return (
      <EmptyState
        title="Không tìm thấy mục tài liệu"
        action={
          <Button variant="primary" onClick={() => navigate('/')}>
            Về trang chủ
          </Button>
        }
      />
    );
  }

  if (item.type === 'quiz') return <QuizPage />;
  if (item.type === 'lesson') return <LessonPage />;
  return <FileItemPage />;
};
