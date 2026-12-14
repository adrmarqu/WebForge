import { login } from "./admin/login";
import { profile } from "./admin/profile";
import { btn, dialog } from "./common";
import { page, layout, component, form } from "./dash/builders";
import { color, typo } from "./dash/decoration";
import { stats, updates, welcome } from "./dash/panel";
import { website, config, lang } from "./dash/general";
import { image, icon } from "./dash/media";
import { nav } from "./dash/nav";
import { project } from "./dash/project";
import { footer } from "./layout/footer";
import { header } from "./layout/header";
import { error } from "./messages/error";
import { success } from "./messages/success";
import { home } from "./others/home";

export const es =
{
    /* Common */
    btn,
    dialog,
    /* Messages */
    error,
    success,
    /* Layouts */
    header,
    footer,
    /* Admin */
    login,
    profile,
    /* Dashboard */
    nav,
    color,
    typo,
    welcome,
    updates,
    stats,
    config,
    website,
    lang,
    page,
    layout,
    component,
    form,
    image,
    icon,
    project,
    /* Editor */
    /* Others */
    home
};