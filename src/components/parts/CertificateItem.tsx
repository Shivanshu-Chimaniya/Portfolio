import type { Certificate } from '../../types';

const CertificateItem = ({ certificate }: { certificate: Certificate }) => {
    return (
        <div className=' p-1'>
            <div className="h-full shadow-(--tile-shadow) border-[var(--tile)] bg-tile border-2 overflow-y-auto pointer-events-auto" style={{ borderRadius: 'var(--rounded-tile)' }}>
                <a
                    href={certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group cursor-pointer"
                >
                    <div className="relative overflow-hidden aspect-video mb-2">
                        <img
                            src={certificate.image.url}
                            alt={certificate.image.alt}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                // Fallback if image fails to load
                                e.currentTarget.style.display = 'none';
                                const fallbackElement = e.currentTarget.nextElementSibling as HTMLElement;
                                if (fallbackElement) {
                                    fallbackElement.style.display = 'flex';
                                }
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/50 to-blue-600/50 items-center justify-center hidden">
                            <div className="text-center">
                                <div className="text-2xl mb-1">🏆</div>
                                <div className="text-xs font-semibold">Certificate</div>
                            </div>
                        </div>

                        <div className="absolute bottom-1 right-1 bg-bg/80 group-hover:text-[12px] transition-all duration-200 text-[10px] px-1.5 py-0.5" style={{ borderRadius: 'var(--rounded-element)' }}>
                            {certificate.date}
                        </div>
                    </div>

                    <div className="flex gap-2 ms-2">
                        <div className="flex-1 min-w-0 ">
                            <h4 className="text-xs uppercase font-semibold line-clamp-2 transition-all duration-200">
                                {certificate.title}
                            </h4>
                            <p className="text-[10px] text-text/60 mt-0.5">{certificate.description}</p>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    )
}

export default CertificateItem