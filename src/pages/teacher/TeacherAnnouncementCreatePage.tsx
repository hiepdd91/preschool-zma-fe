import React from 'react';
import { Page, Input, Checkbox, useSnackbar } from 'zmp-ui';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ClassSwitcher from '@/components/ClassSwitcher';
import { navigateBack } from '@/utils/navigation';
import { useSelectedClass } from '@/features/teacher/selected-class';
import { useSendAnnouncement } from '@/features/teacher/teacher.query';

const TeacherAnnouncementCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { openSnackbar } = useSnackbar();
  const { cls } = useSelectedClass();
  const send = useSendAnnouncement();
  const [scope, setScope] = React.useState<'class' | 'children'>('class');
  const [childIds, setChildIds] = React.useState<number[]>([]);
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const errors = {
    title: !title.trim(),
    content: !content.trim(),
    children: scope === 'children' && childIds.length === 0,
  };

  const toggleChild = (id: number): void =>
    setChildIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  const submit = (): void => {
    setSubmitted(true);
    if (!cls || Object.values(errors).some(Boolean)) return;
    send.mutate(
      {
        classId: cls.id,
        childIds: scope === 'class' ? null : childIds,
        title: title.trim(),
        content: content.trim(),
      },
      {
        onSuccess: () => {
          openSnackbar({
            text: 'Đã gửi, phụ huynh nhận tin báo qua Zalo',
            type: 'success',
            duration: 2000,
          });
          navigateBack(navigate);
        },
        onError: () => openSnackbar({ text: 'Chưa gửi được, cô thử lại nhé', type: 'error' }),
      }
    );
  };

  return (
    <Page className="bg-surface flex flex-col h-screen">
      <Header variant="back" title="Thông báo mới" />
      <ClassSwitcher />
      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
          <span className="text-body-md text-dark">Gửi tới</span>
          <div className="grid grid-cols-2 gap-1 bg-surface rounded-lg p-1">
            {(['class', 'children'] as const).map((s) => (
              <span
                key={s}
                onClick={() => setScope(s)}
                className={`text-center py-2 rounded-md text-body-md font-medium cursor-pointer ${
                  scope === s ? 'bg-white text-brand shadow-sm' : 'text-meta'
                }`}
              >
                {s === 'class' ? `Cả ${cls?.name ?? 'lớp'}` : 'Chọn bé'}
              </span>
            ))}
          </div>
          {scope === 'children' && (
            <div className="flex flex-col">
              {cls?.children.map((c) => (
                <div key={c.id} className="py-2 border-b border-divider last:border-none">
                  <Checkbox
                    value={c.id}
                    checked={childIds.includes(c.id)}
                    onChange={() => toggleChild(c.id)}
                    label={c.name}
                  />
                </div>
              ))}
              {submitted && errors.children && (
                <span className="text-body-sm text-danger pt-2">Cô chọn ít nhất một bé</span>
              )}
            </div>
          )}
        </div>
        <div className="bg-white rounded-xl p-4 flex flex-col gap-4">
          <Input
            label="Tiêu đề"
            placeholder="Ví dụ: Chuẩn bị đồ cho buổi dã ngoại"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={150}
            status={submitted && errors.title ? 'error' : ''}
            errorText="Cô nhập tiêu đề"
          />
          <Input.TextArea
            label="Nội dung"
            placeholder="Nội dung thông báo gửi phụ huynh"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={5000}
            showCount
            status={submitted && errors.content ? 'error' : ''}
            errorText="Cô nhập nội dung"
          />
        </div>
        <p className="text-body-sm text-muted px-1 m-0">
          Phụ huynh đọc đầy đủ trong Mini App và nhận tin báo qua Zalo. Đính kèm ảnh, file làm sau.
        </p>
      </div>
      <div className="px-4 py-3 bg-white border-t border-divider">
        <button
          onClick={submit}
          disabled={send.isPending}
          className="w-full py-3 bg-brand border-none rounded-full text-body-lg font-medium text-white cursor-pointer disabled:opacity-60"
        >
          {send.isPending ? 'Đang gửi...' : 'Gửi thông báo'}
        </button>
      </div>
    </Page>
  );
};

export default TeacherAnnouncementCreatePage;
