import { useTranslation } from '../../../../i18n/useTranslation';
import { getLogin } from '../../../../store/utils/auth';
import { useAppStore } from '../../../../store/useAppStore';
import { useShallow } from 'zustand/shallow';
import { cleanDate } from '../../../../utils/utils';
import
{
    pageLimit as pl,
    layoutLimit as ll,
    componentLimit as cl,
    formLimit as fl,
    colorLimit as co,
    typoLimit as tl,
    imageLimit as il,
    iconLimit as ic,
    langLimit as lgl
} from '../../../../constants/limits';
import './Stats.scss'
import { useState } from 'react';
import { countUsedElements } from '../../../../store/utils/use';
import TitleSection from '../../../../components/common/TitleSection/TitleSection';

interface CardProps
{
    title: string;
    action?: React.ReactNode;
    children: React.ReactNode;
};

interface ItemProps
{
    title: string;
    value: string;
};

interface HourProps
{
    hour: boolean;
    onChange: () => void;
    text: string;
}

const ItemCard = ({title, value}: ItemProps) =>
{
    if (!value || value == "0 / 0") value = "-";

    return (
    <div className='stat-item'>
        <p>{title}</p>
        <p className='capitalize'>{value}</p>
    </div>
    );
};

const ToggleHour = ({hour, onChange, text}: HourProps) =>
{
    return (
    <label className='stat-toggle'>
        <input
            type="checkbox"
            checked={hour}
            onChange={onChange}
        />
        <span className='stat-toggle-track' aria-hidden="true">
            <span className='stat-toggle-thumb' />
        </span>
        <span className='stat-toggle-label'>{text}</span>
    </label>
    )
};

const StatCard = ({title, action, children}: CardProps) =>
{
    return (
    <section className='stat-card'>
        <div className='stat-card-header'>
            <h3>{title}</h3>
            {action}
        </div>
        {children}
    </section>
    );
};

const StatsView = () =>
{
    const { t } = useTranslation();
    const login = getLogin();
    const [showHour, setShowHour] = useState(false)

    // Prefix of t()
    const p: string = "stats";

    // Project Stats
    const { name, tpl, version, created, last, exp, save } = useAppStore(useShallow((state) => (
    {
        name: state.website.name,
        tpl: state.website.template,
        version: state.website.version,
        created: cleanDate(state.website.creation, showHour),
        last: cleanDate(state.website.last, showHour),
        exp: cleanDate(state.website.exp, showHour),
        save: cleanDate(state.website.save, showHour),
    })));
    // Creation stats
    const { np, nl, nc, nf, nco, nt, ni, nic, lg } =
    useAppStore(useShallow((state) => (
    {
        np: state.pages.length,
        nl: state.layouts.length,
        nc: state.components.length,
        nf: state.forms.length,
        nco: state.colors.length,
        nt: state.typos.length,
        ni: state.images.length,
        nic: state.icons.length,
        lg: state.config.lang.langs.length
    })));
    const total: number = nl + nc + nf + nco + nt + ni + nic;
    // Use stats
    const { layouts: ul, components: uc, forms: uf, images: ui, icons: uic } = countUsedElements()
    
    const { uco, ut } =
    useAppStore(useShallow((state) => (
    {
        uco: state.colors.length,
        ut: state.typos.length,
    })));
    const totalUses: number = ul + uc + uf + uco + ut + ui + uic;

    const c = (a: number, b: number): string => `${a} / ${b}`;
    const handleHours = () => setShowHour((prev) => !prev);

    return (
    <div id="stats">
        {/* Title */}
        <TitleSection title={t(`${p}.title`)} />
        {/* General */}
        <StatCard title={t(`${p}.general`)}>
            <ItemCard title={t(`${p}.name`)} value={name}/>
            <ItemCard title={t(`${p}.tpl`)} value={tpl}/>
            <ItemCard title={t(`${p}.version`)} value={version}/>
        </StatCard>
        {/* Cuotas */}
        <StatCard title={t(`${p}.quote`)}>
            <ItemCard title={t(`${p}.pages`)} value={c(np, pl)} />
            <ItemCard title={t(`${p}.lay`)} value={c(nl, ll)} />
            <ItemCard title={t(`${p}.comp`)} value={c(nc, cl)} />
            <ItemCard title={t(`${p}.form`)} value={c(nf, fl)} />
            <ItemCard title={t(`${p}.col`)} value={c(nco, co)} />
            <ItemCard title={t(`${p}.txt`)} value={c(nt, tl)} />
            <ItemCard title={t(`${p}.img`)} value={c(ni, il)} />
            <ItemCard title={t(`${p}.icon`)} value={c(nic, ic)} />
            <ItemCard title={t(`${p}.lang`)} value={c(lg, lgl)} />
        </StatCard>
        {/* Uso */}
        <StatCard title={t(`${p}.use`)}>
            <ItemCard title={t(`${p}.lay`)} value={c(ul, nl)} />
            <ItemCard title={t(`${p}.comp`)} value={c(uc, nc)} />
            <ItemCard title={t(`${p}.form`)} value={c(uf, nf)} />
            <ItemCard title={t(`${p}.col`)} value={c(uco, nco)} />
            <ItemCard title={t(`${p}.txt`)} value={c(ut, nt)} />
            <ItemCard title={t(`${p}.img`)} value={c(ui, ni)} />
            <ItemCard title={t(`${p}.icon`)} value={c(uic, nic)}/>
            <ItemCard
                title={t(`${p}.tot`)}
                value={c(totalUses, total)}
            />
        </StatCard>
        {/* State data */}
        <StatCard
            title={t(`${p}.state`)}
            action=
            {
                <ToggleHour 
                    hour={showHour}
                    onChange={handleHours}
                    text={t(`${p}.hour`)}
                />
            }
        >
            <ItemCard title={t(`${p}.start`)} value={created}/>
            <ItemCard title={t(`${p}.upd`)} value={last}/>
            <ItemCard title={t(`${p}.exp`)} value={exp}/>
            {login &&
                <ItemCard title={t(`${p}.save`)} value={save}/>}
        </StatCard>
    </div>
    );
};

export default StatsView;