import { useEffect, useState } from "react";
import TitleSection from "../../../../components/common/TitleSection/TitleSection";
import { useTranslation } from "../../../../i18n/useTranslation";
import { useAppStore } from "../../../../store/useAppStore";
import './Website.scss';
import { deleteMediaBlob, getMediaBlob, saveMediaBlob } from "../../../../utils/indexedDB";
import { FAVICON_KEY } from "../../../../constants/indexedDB";
import { isValidImage } from "../../../../utils/utils";
import { toast } from "sonner";

const WebsiteView = () =>
{
    const { t } = useTranslation();

    const p = "website";
    const faviconDefault = "/favicon.png";
    const defaultName = "WebForge"

    const [source, setSource] = useState<string>(faviconDefault);

    const name = useAppStore((state) => state.config.name);
    const prefix = useAppStore((state) => state.config.prefix) || "";
    const sufix = useAppStore((state) => state.config.sufix) || "";

    const updateConfig = useAppStore((state) => state.updateConfig);

    const handleName = (e: React.ChangeEvent<HTMLInputElement>) =>
        updateConfig({ name: e.target.value });
    const handlePrefix = (e: React.ChangeEvent<HTMLInputElement>) =>
        updateConfig({ prefix: e.target.value });
    const handleSufix = (e: React.ChangeEvent<HTMLInputElement>) =>
        updateConfig({ sufix: e.target.value });

    /* Get favicon (from indexedDB) */
    useEffect(() =>
    {
        let active = true;
        let objectUrl: string | null = null;

        const loadFavicon = async () =>
        {
            const blob = await getMediaBlob(FAVICON_KEY);
            if (!active) return ;

            if (blob)
            {
                objectUrl = URL.createObjectURL(blob);
                setSource(objectUrl);
            }
            else setSource(faviconDefault);
        };

        loadFavicon();

        return () =>
        {
            active = false;
            if (objectUrl?.startsWith("blob:"))
                URL.revokeObjectURL(objectUrl);
        };
    }, []);

    /* New favicon (Save facicon to indexedDB) */
    const newFavicon = async (e: React.ChangeEvent<HTMLInputElement>) =>
    {
        const file = e.target.files?.[0];
        if (!file) return ;

        try
        {
            const valid = await isValidImage(file);
            if (!valid) {
                toast.error(t('error.400.file_favicon')); return ; }

            await saveMediaBlob(FAVICON_KEY, file);

            if (source.startsWith("blob:"))
                URL.revokeObjectURL(source);

            const url = URL.createObjectURL(file);
            setSource(url);
            toast.success(t('success.file_favicon'));
        }
        catch (error)
        {
            console.error("Error:", error)
            toast.error(t('error.500.read_image'));
        }
        finally
        {
            e.target.value = "";
        }
    };

    /* Delete favicon (from useState and indexedDB) */
    const deleteFavicon = async () =>
    {
        await deleteMediaBlob(FAVICON_KEY);
        if (source.startsWith("blob:")) URL.revokeObjectURL(source);
        setSource(faviconDefault);
        toast.success(t('success.file_favicon_deleted'));
    };

    return (
    <div id="website-general">
        <TitleSection title={t(`${p}.title_section`)} />
        {/* Browser tab preview */}
        <section className="web-preview-card">
            <div className="browser-chrome">
                <div className="browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                </div>
                <div className="browser-tab">
                    <img src={source} alt="favicon" title="favicon" className="browser-tab-icon" />
                    <span className="browser-tab-title">
                        {prefix ? `${prefix} ` : ""}
                        {t(`${p}.title`)}
                        {sufix ? ` ${sufix}` : ""}
                    </span>
                    {/* The x */}
                    <span className="browser-tab-close" aria-hidden="true">
                        &times;
                    </span>
                </div>
            </div>
            <div className="browser-address">
                <span className="address-pill">{name ? name : defaultName}</span>
            </div>
        </section>

        {/* Site identity */}
        <section className="web-card">
            <div className="web-card-header">
                <h3>{t(`${p}.name`)}</h3>
            </div>

            {/* Website name */}
            <div className="web-field">
                <label htmlFor="web-name-input">{t(`${p}.name`)}</label>
                <input
                    id="web-name-input"
                    type="text"
                    className="web-input"
                    value={name}
                    placeholder={defaultName}
                    onChange={handleName}
                />
            </div>

            <div className="web-divider" />

            {/* Favicon */}
            <div className="web-field web-field-favicon">
                <label htmlFor="web-favicon-input">{t(`${p}.ico`)}</label>
                <div className="favicon-control">
                    {/* Favicon image + Remove Favicon */}
                    <div className="favicon-preview">
                        <img src={source} alt="favicon" title="favicon" />
                        {source !== faviconDefault && (
                            <button
                                type="button"
                                aria-label={t(`${p}.remove_favicon`)}
                                title={t(`${p}.remove_favicon`)}
                                className="favicon-remove"
                                onClick={deleteFavicon}
                            >
                                x
                            </button>
                        )}
                    </div>
                    {/* Favicon input */}
                    <label htmlFor="web-favicon-input" className="favicon-upload">
                        <span className="favicon-upload-text">{t(`${p}.ico`)}</span>
                        <input
                            id="web-favicon-input"
                            type="file"
                            accept="image/*"
                            className="visually-hidden"
                            onChange={newFavicon}
                        />
                    </label>
                </div>
            </div>
        </section>

        {/* Title format */}
        <section className="web-card">
            <div className="web-card-header">
                <h3>{t(`${p}.title`)}</h3>
            </div>

            <div className="web-grid">
                {/* Prefix */}
                <div className="web-field">
                    <label htmlFor="web-prefix-input">{t(`${p}.pre`)}</label>
                    <input
                        id="web-prefix-input"
                        type="text"
                        className="web-input"
                        value={prefix}
                        placeholder={name ? `${name} |` : `${defaultName} |`}
                        onChange={handlePrefix}
                    />
                </div>

                {/* Sufix */}
                <div className="web-field">
                    <label htmlFor="web-suffix-input">{t(`${p}.suf`)}</label>
                    <input
                        id="web-suffix-input"
                        type="text"
                        className="web-input"
                        value={sufix}
                        placeholder={name ? `| ${name}` : `| ${defaultName}`}
                        onChange={handleSufix}
                    />
                </div>
            </div>

            {/* Result */}
            <div className="title-preview-box">
                <span className="title-preview-label">{t(`${p}.title`)}</span>
                <div className="title-preview-value">
                    {prefix && <span className="title-affix">{prefix}</span>}
                    
                    <span className="title-core">{t(`${p}.title`)}</span>
                    
                    {sufix && <span className="title-affix">{sufix}</span>}
                </div>
            </div>
        </section>
    </div>
    );
};

export default WebsiteView;
