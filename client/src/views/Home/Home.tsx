import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "../../i18n/useTranslation";
import { useAppStore } from "../../store/useAppStore.ts";

import Button from "../../components/common/Button/Button";
import DialogSelect from "../../components/common/Dialog/DialogSelect";
import DialogConfig from "../../components/common/Dialog/DialogConfig";
import ThumbnailCard from "../../components/common/ThumbnailCard/ThumbnailCard";

import { getTemplate, templatesList } from "../../utils/templates";

const HomeView = () =>
{
    const { t } = useTranslation();
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);
    const storeData = useAppStore(); // Debug
    const { loadTemplate } = useAppStore();

    const [tpl, setTpl] = useState<string | null>(null);
    const [isSelectOpen, setIsSelectOpen] = useState<boolean>(false);
    const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);

    const [newError, setNewError] = useState<string | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [configError, setConfigError] = useState<string | null>(null);

    const goDashboard = () => navigate("/dashboard/welcome");
    
    const isStoreData = false;

    const blank = getTemplate("blank");

    /* New tpl */
    const openSelect = (): void =>
    {
        setTpl(null);
        setIsSelectOpen(true);
    }
    const closeSelect = (): void => setIsSelectOpen(false);
    const saveSelect = (): void =>
    {
        if (blank) loadTemplate(blank);

        closeSelect();
        setNewError(null);
        
        if (!tpl) return ;
        const templateData = getTemplate(tpl);
        
        if (!templateData)
        {
            setNewError(t('404.tpl'));
            return ;
        }
        
        loadTemplate(templateData);
        goDashboard();
    };

    /* Load tpl */
    const openLoad = (): void => inputRef.current?.click();
    const getFiles = async (event: React.ChangeEvent<HTMLInputElement>) =>
    {
        const file = event.target.files?.[0];
            if (!file) return ;
    };

    /* Config */
    const openConfig = (): void => setIsConfigOpen(true);
    const closeConfig = (): void => setIsConfigOpen(false);
    const handleDownload = (): void =>
    {
        setConfigError(null);
    };
    
    return (
    <>
    <section>
        <h2>{t('home.title')}</h2>

        {/* Continue button */}
        {isStoreData && (
            <Button onClick={goDashboard} variant="primary">
                {t('btn.home.continue')}
            </Button>
        )}

        {/* New tpl button */}
        <Button onClick={openSelect} variant="primary">
            {t('btn.home.new')}
        </Button>
        <span>{newError}</span>

        {/* Load tpl button */}
        <Button onClick={openLoad} variant="secondary">
            {t('btn.home.load')}
        </Button>
        <span>{loadError}</span>

        <input
            type="file" 
            ref={inputRef} 
            className="hidden"
            accept=".json,application/json,.zip,application/zip" 
            onChange={getFiles} 
        />

        {/* Config button */}
        <Button onClick={openConfig} variant="special">
            {t('btn.home.makefile')}
        </Button>
        <span>{configError}</span>

        <pre>
            {JSON.stringify(storeData, null, 2)}
        </pre>
    </section>
    
    <DialogSelect
        title={t('home.dialog_tpl')}
        isOpen={isSelectOpen}
        onCancel={closeSelect}
        onSave={saveSelect}
    >
        {templatesList.map((tpl) =>
        (
            <ThumbnailCard key={tpl.id} thumbnail={tpl.image} title={tpl.name} alt={tpl.name} onClick={() => setTpl(tpl.id)} />
        ))}
    </DialogSelect>

    <DialogConfig
        isOpen={isConfigOpen}
        title={t('home.dialog_make')}
        onCancel={closeConfig}
        onDownload={handleDownload}
    >
        {/* Componente de configuracion */}
    </DialogConfig>
    </>
    );
};

export default HomeView;