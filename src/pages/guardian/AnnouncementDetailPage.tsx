import React from 'react';
import { Page, Icon, ImageViewer } from 'zmp-ui';
import { openWebview } from 'zmp-sdk';
import { useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Loading from '@/components/Loading';
import EmptyState from '@/components/EmptyState';
import { formatDateTime } from '@/lib/date';
import { useAnnouncement } from '@/features/announcements/announcements.query';

const AnnouncementDetailPage: React.FC = () => {
  const { id } = useParams();
  const { data: item, isLoading, isError } = useAnnouncement(Number(id));
  const [viewerIndex, setViewerIndex] = React.useState<number | null>(null);

  const images = item?.attachments.filter((a) => a.kind === 'image') ?? [];
  const files = item?.attachments.filter((a) => a.kind === 'file') ?? [];

  return (
    <Page className="bg-white flex flex-col h-screen">
      <Header variant="back" title="Thông báo" />
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {isLoading && <Loading />}
        {isError && <EmptyState icon="zi-warning-circle" title="Không mở được thông báo" />}
        {item && (
          <>
            <div className="flex flex-col gap-2">
              <h1 className="text-title-lg font-semibold text-primary leading-6 m-0">
                {item.title}
              </h1>
              <span className="text-body-sm text-muted">
                {item.senderName} · Gửi tới {item.scopeLabel} · {formatDateTime(item.sentAt)}
              </span>
            </div>
            <div className="text-body-lg text-dark leading-6 whitespace-pre-line">
              {item.content}
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {images.map((img, i) => (
                  <img
                    key={img.id}
                    src={img.thumbUrl ?? img.url}
                    alt={img.name}
                    onClick={() => setViewerIndex(i)}
                    className="w-full aspect-[4/3] object-cover rounded-lg bg-surface cursor-pointer"
                  />
                ))}
              </div>
            )}

            {files.map((f) => (
              <div
                key={f.id}
                onClick={() =>
                  openWebview({ url: f.url }).catch(() => window.open(f.url, '_blank'))
                }
                className="flex items-center gap-3 p-3 rounded-lg bg-surface cursor-pointer"
              >
                <Icon icon="zi-file" className="text-brand" />
                <span className="text-body-md text-primary flex-1 truncate">{f.name}</span>
                <Icon icon="zi-download" size={20} className="text-meta" />
              </div>
            ))}

            <ImageViewer
              images={images.map((img) => ({ src: img.url, alt: img.name, key: String(img.id) }))}
              visible={viewerIndex !== null}
              activeIndex={viewerIndex ?? 0}
              onClose={() => setViewerIndex(null)}
            />
          </>
        )}
      </div>
    </Page>
  );
};

export default AnnouncementDetailPage;
