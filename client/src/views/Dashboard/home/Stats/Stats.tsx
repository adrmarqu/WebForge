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
    capitalize?: boolean;
};

interface HourProps
{
    hour: boolean;
    onChange: () => void;
    text: string;
}

const ItemCard = ({title, value, capitalize = true}: ItemProps) =>
{
    if (!value || value == "0 / 0") value = "-";

    return (
    <div className='stat-item'>
        <p>{title}</p>
        <p className={capitalize ? 'capitalize' : ""}>{value}</p>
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
    const login = getLogin();
    const [showHour, setShowHour] = useState(false)

    // Project Stats
    const { name, tpl, version, created, last, exp, save } = useAppStore(useShallow((state) => (
    {
        name: state.config.name,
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
        <TitleSection title="Website data" />
        {/* General */}
        <StatCard title="General">
            <ItemCard title="Project name" value={name} capitalize={false}/>
            <ItemCard title="Base template" value={tpl}/>
            <ItemCard title="Project version" value={version}/>
        </StatCard>
        {/* Quotas */}
        <StatCard title="Project quotas (created / max)">
            <ItemCard title="Pages" value={c(np, pl)} />
            <ItemCard title="Layouts" value={c(nl, ll)} />
            <ItemCard title="Components" value={c(nc, cl)} />
            <ItemCard title="Forms" value={c(nf, fl)} />
            <ItemCard title="Colors" value={c(nco, co)} />
            <ItemCard title="Typography" value={c(nt, tl)} />
            <ItemCard title="Images" value={c(ni, il)} />
            <ItemCard title="Icons" value={c(nic, ic)} />
            <ItemCard title="Languages" value={c(lg, lgl)} />
        </StatCard>
        {/* Usage */}
        <StatCard title="Usage & cleanup (used / created)">
            <ItemCard title="Layouts" value={c(ul, nl)} />
            <ItemCard title="Components" value={c(uc, nc)} />
            <ItemCard title="Forms" value={c(uf, nf)} />
            <ItemCard title="Colors" value={c(uco, nco)} />
            <ItemCard title="Typography" value={c(ut, nt)} />
            <ItemCard title="Images" value={c(ui, ni)} />
            <ItemCard title="Icons" value={c(uic, nic)}/>
            <ItemCard
                title="Unused elements"
                value={c(totalUses, total)}
            />
        </StatCard>
        {/* State data */}
        <StatCard
            title="Activity & status"
            action=
            {
                <ToggleHour 
                    hour={showHour}
                    onChange={handleHours}
                    text="Show hours and minutes"
                />
            }
        >
            <ItemCard title="Created at" value={created}/>
            <ItemCard title="Updated at" value={last}/>
            <ItemCard title="Exported at" value={exp}/>
            {login &&
                <ItemCard title="Saved at" value={save}/>}
        </StatCard>
    </div>
    );
};

export default StatsView;