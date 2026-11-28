/* Welcome, Updates, Stats, General, Website, Langs */
export const welcome =
{
    title: "Bienvenido a WebForge",
    intro: "Tu espacio de trabajo visual para diseñar, estructurar y exportar interfaces frontend listas para usar. Crea desde piezas aisladas hasta proyectos completos partiendo de un lienzo en blanco o acelerando el proceso con nuestras plantillas base.",

    guide_title: "Guía rápida: ¿Qué puedes crear hoy?",
    guide_content: "Está guía te explicara de que trata cada parte de está página web.",

    home:
    {
        title: "Panel",
        intro: "En este apartado podras ver una guía para utilizar la web, las últimas actualizaciones y las estadísitcas de tu página web.",

        updates:
        {
            title: "Actualizaciones",
            paragraphs:
            [
                "En este apartado se mostrá el contenido de las actualizaciones de WebForge. Se podrá ver de cada actualización la versión, los elementods actualizados, añadidos o eliminados y la fecha en la que se actualizo."
            ]
        },

        stats:
        {
            title: "Estadísitcas",
            paragraphs:
            [
                "Aqui podrás ver las estadísitcas de tu página web, estara dividio en 3 secciones: El nombre del proyecto, la plantilla utilizada, que versión del proyecto es, cuantas páginas, componentes, formularios e imagenes tienes en la web, y las fechas de creación y de la última vez que guardaste o exportaste el proyecto.",
                
                "En general podrás ver el nombre del proyecto, la plantilla base utilizada y la versión de tu proyecto. La versión empieza por 1.0.0, y. cada vez que exportes el proyecto, la versión aumentara.",
                
                "En datos de contenido mostrará las cantidades de tu proyecto: Cuantos elementos de cada (páginas, formularios, imágenes...) has creado, y cuantos elementos estas utilizando en tu proyecto actualmente.",
                
                "En actividad y estado, se mostrará la fecha de creación del proyecto y la fecha de la última actualización (el último export)."
            ]
        }
    },

    general:
    {
        title: "General",
        intro: "Configuración general del proyecto",

        website:
        {
            title: "Sitio web",
            paragraphs:
            [
                "Aqui podras escoger el nombre de la web, el favicon de la web y los prefijos y sufijos de los títulos de las páginas. Por ejemplo, si pones de prefijo 'WebForde | ', todos los títulos tendrán este prefijo: 'WebForge | Home'."
            ]
        },

        config:
        {
            title: "Configuración de la web",
            paragraphs:
            [
                "Aqui podrás establecer valores por defecto, que serían el ancho máximo, el padding de la web, el fondo y la tipografía principal y secundaria.",
                "Estos valores solo estarán por defecto, luego se podrán cambiar en el editor sin problemas.",
                "El padding de la web solo afectara al body, no afectará el padding del resto de componentes.",
                "La tipografía principal será para títulos y la secundaria para textos (el resto)."
            ]
        },

        lang:
        {
            title: "Idiomas del proyecto",
            paragraphs:
            [
                "En el apartado de idiomas podrás escoger los idiomas que va a tener tu proyecto. Deberás escoger un idioma principal, que estará por defecto en inglés. Los idiomas secundarios son opcionales.",
                "Todos los textos de la web los deberás escribir en el idioma principal que hayas escogido.",
                "En caso de escoger más de un idioma (o de haber marcado la opción en Exportar Proyecto), los textos se generaran en archivos aparte en la exportación."
            ]
        }
    },

    colors:
    {
        title: "Colores",
        intro: "En este apartado puedes configurar los colores de tu proyecto.",

        list:
        {
            title: "Lista de colores",
            paragraphs:
            [
                "En el apartado de colores, tendrás 2 listas de colores (fondos y colores) donde podras añadir, modificar o eliminar los colores. Un color estará formado po el color, el hover, el active y el disabled y, en caso de activar el modo oscuro, de sus contrapartes.",

                "La lista de fondos podrás elegir entre un color o una imagen, la imagen puede ser una imagen del apartado media o una imagen de tu ordenador, en este caso esa imagen se guardara automaticamente en media. En caso de ser color le podrás meter el modo oscuro.",

                "En la lista de colores, podrás seleccionar un color, un hover (cuando pasas el click por encima), un active (cuando estas haciendo click) y un disabled (cuando el elemento está desactivado)."
            ]
        },

        add:
        {
            title: "Añadir color",
            paragraphs:
            [
                "Al pulsar el botón de añadir color o modificar color en la lista de colores se abrira una ventana emergente donde podras configurar el color nuevo o seleccionado.",
                
                "En la ventana emergente, en la parte izquierda podrás escoger un nombre para el color, así como, escribir los colores que tu quieras. En la parte derecha podrás ver varias listas de colores, que són: colores básicos, colores de la plantilla y colores usados por el usuario que podrás escoger directamente."
            ]
        }
    },

    typo:
    {
        title: "Tipografía",
        intro: "Aqui puedes manejar las tipografías del proyecto.",

        list:
        {
            title: "Lista de tipografías",
            paragraphs:
            [
                "En el apartado de tipografías verás una lista con todas las tipografías del proyecto, siempre habrá al menos una tipografía presente."
            ]
        },

        add:
        {
            title: "Añadir tipografía",
            paragraphs:
            [
                "En esta ventana emergente podrás añadir una tipografía disponible en WebForge, o importar una de tu ordenador."
            ]
        }
    },

    media:
    {
        title: "Media",
        intro: "Galería de imagenes del proyecto.",

        gallery:
        {
            title: "Galería de imagenes",
            paragraphs:
            [
                "Este apartado es la galería de todas las imagenes del proyecto: Las que vienen de WebForge y las que hayas subido tu."
            ]
        },

        add:
        {
            title: "Añadir imagenes",
            paragraphs:
            [
                "Podrás añadir imagenes desde tu ordenador (podrás añadir más de una al mismo tiempo) y además, podrás configurarlas."
            ]
        },

        config:
        {
            title: "Editar imagen",
            paragraphs:
            [
                "Podrás editar el ancho, la altura, la rotación, el nombre, el titulo de las imagenes, incluso podrás recortarlas."
            ]
        }
    },

    icons:
    {
        title: "Iconos",
        intro: "Galería de iconos del proyecto.",

        gallery:
        {
            title: "Galería de iconos",
            paragraphs:
            [
                "Este apartado es la galería de todos los iconos del proyecto: Los que vienen de WebForge y los que hayas subido tu. Estos iconos sirven para logos e iconos en el editor."
            ]
        },

        add:
        {
            title: "Añadir iconos",
            paragraphs:
            [
                "Podrás añadir iconos desde tu ordenador (podrás añadir más de uno al mismo tiempo) y además, podrás configurarlos."
            ]
        },

        config:
        {
            title: "Editar icono",
            paragraphs:
            [
                "Podrás editar el nombre, el titulo y la rotación."
            ]
        }
    },

    pages:
    {
        title: "Páginas",
        intro: "En este apartado estan todas las páginas del proyecto",

        list:
        {
            title: "",
            paragraphs:
            [
                
            ]
        },

        add:
        {
            title: "",
            paragraphs:
            [
                
            ]
        }
    },

    layouts:
    {
        title: "Estructuras",
        intro: "En este apartado estan todos los headers y footers del proyecto",

        list:
        {
            title: "",
            paragraphs:
            [
                
            ]
        },

        add:
        {
            title: "",
            paragraphs:
            [
                
            ]
        }
    },

    components:
    {
        title: "Componentes",
        intro: "En este apartado estan todos los componentes del proyecto",

        list:
        {
            title: "",
            paragraphs:
            [
                
            ]
        },

        add:
        {
            title: "",
            paragraphs:
            [
                
            ]
        }
    },

    forms:
    {
        title: "Formularios",
        intro: "En este apartado estan todos los formularios del proyecto",

        list:
        {
            title: "",
            paragraphs:
            [
                
            ]
        },

        add:
        {
            title: "",
            paragraphs:
            [
                
            ]
        }
    },

    project:
    {
        title: "Proyecto",
        intro: "En este apartado estan las opciones del proyecto: exportar proyecto, exportar json, importar, eliminar.",

        download: // Export project
        {
            title: "Exportar proyecto",
            paragraphs:
            [
                
            ]
        },
        export:
        {
            title: "Exportar JSON",
            paragraphs:
            [
                
            ]
        },

        import:
        {
            title: "Importar proyecto",
            paragraphs:
            [
                
            ]
        },

        remove:
        {
            title: "Eliminar proyecto",
            paragraphs:
            [
                
            ]
        }
    }
};

export const updates =
{
    
};

export const stats =
{
    
};