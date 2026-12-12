/**
 * Shared Google Maps embed iframe for wedding templates.
 */
export default function MapEmbed({
  src,
  title = 'Map Location',
  className = '',
  iframeClassName = '',
  height = '100%',
}) {
  return (
    <div className={className}>
      <iframe
        src={src}
        width="100%"
        height={height}
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        className={iframeClassName}
        title={title}
      />
    </div>
  );
}
