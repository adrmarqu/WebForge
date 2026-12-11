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
    iconLimit as ic
} from '../../../../constants/limits';
import './Stats.scss'
import { useState } from 'react';

interface CardProps
{
    title: string;
    children: React.ReactNode;
};

interface ItemProps
{
    title: string;
    value: string;
};

const ItemCard = ({title, value}: ItemProps) =>
{
    if (!value) value = "-";

    return (
    <div className='stat-item'>
        <p>{title}</p>
        <p>{value}</p>
    </div>
    );
};

const StatCard = ({title, children}: CardProps) =>
{
    return (
    <div className='stat-card'>
        <h3>{title}</h3>
        {children}
    </div>
    );
};

const StatsView = () =>
{
    const { t } = useTranslation();
    const login = getLogin();
    const [showHour, setShowHour] = useState(false)

    // Prefix of t()
    const p: string = "stats";

    // Stats
    const { name, tpl, version, created, last, exp, save } = useAppStore(useShallow((state) => ({
        name: state.website.name,
        tpl: state.website.template,
        version: state.website.version,
        created: cleanDate(state.website.creation, showHour),
        last: cleanDate(state.website.last, showHour),
        exp: cleanDate(state.website.exp, showHour),
        save: cleanDate(state.website.save, showHour),
    })));

    const np = useAppStore((state) => state.pages.length)
    const nl = useAppStore((state) => state.layouts.length)
    const nc = useAppStore((state) => state.components.length)
    const nf = useAppStore((state) => state.forms.length)
    const nco = useAppStore((state) => state.colors.length)
    const nt = useAppStore((state) => state.typos.length)
    const ni = useAppStore((state) => state.images.length)
    const nic = useAppStore((state) => state.icons.length)
    const total: number = nl + nc + nf + nco + nt + ni + nic;

    const c = (a: number, b: number): string => `${a} / ${b}`;

    const handleHours = () => setShowHour(!showHour);

    return (
    <section id="stats">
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
        </StatCard>
        {/* Uso */}
        <StatCard title={t(`${p}.use`)}>
            <ItemCard title={t(`${p}.lay`)} value={c(0, nl)} />
            <ItemCard title={t(`${p}.comp`)} value={c(0, nc)} />
            <ItemCard title={t(`${p}.form`)} value={c(0, nf)} />
            <ItemCard title={t(`${p}.col`)} value={c(0, nco)} />
            <ItemCard title={t(`${p}.txt`)} value={c(0, nt)} />
            <ItemCard title={t(`${p}.img`)} value={c(0, ni)} />
            <ItemCard title={t(`${p}.icon`)} value={c(0, nic)} />
            <ItemCard title={t(`${p}.tot`)} value={c(0, total)} />
        </StatCard>
        {/* State data */}
        <StatCard title={t(`${p}.state`)}>
            <ItemCard title={t(`${p}.start`)} value={created}/>
            <ItemCard title={t(`${p}.upd`)} value={last}/>
            <ItemCard title={t(`${p}.exp`)} value={exp}/>
            {login &&
                <ItemCard title={t(`${p}.save`)} value={save}/>}
        </StatCard>
        <button onClick={handleHours}>{t(`${p}.hour`)}</button>
    </section>
    );
};

export default StatsView;