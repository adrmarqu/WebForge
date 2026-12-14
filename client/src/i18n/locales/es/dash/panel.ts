/* Welcome, Updates, Stats, General, Website, Langs */
export const welcome =
{
    title: "Bienvenido a WebForge",
    intro: "Tu espacio de trabajo visual para diseñar, estructurar y exportar interfaces frontend listas para usar. Crea desde piezas aisladas hasta proyectos completos partiendo de un lienzo en blanco o acelerando el proceso con nuestras plantillas base.",

    guide_title: "Guía rápida: ¿Qué puedes crear hoy?",
    guide_content: "Esta guía te explica para qué sirve cada apartado de WebForge y qué puedes hacer en cada sección.",

    home:
    {
        title: "Panel",
        intro: "En este apartado puedes consultar la guía de uso, las últimas actualizaciones de la plataforma y las estadísticas de tu proyecto.",

        updates:
        {
            title: "Actualizaciones",
            paragraphs:
            [
                "Aquí se muestra el historial de actualizaciones de WebForge. En cada entrada podrás ver el número de versión, la fecha de publicación y el detalle de los elementos añadidos, actualizados o eliminados."
            ]
        },

        stats:
        {
            title: "Estadísticas",
            paragraphs:
            [
                "Aquí podrás consultar las estadísticas de tu proyecto, divididas en tres bloques: información general, datos de contenido y actividad.",

                "En información general verás el nombre del proyecto, la plantilla base utilizada y su versión actual. La versión comienza en 1.0.0 y aumenta automáticamente cada vez que exportas el proyecto.",

                "En datos de contenido se muestran las cantidades de tu proyecto: cuántos elementos de cada tipo (páginas, estructuras, componentes, formularios, imágenes, etc.) has creado y cuántos estás utilizando actualmente.",

                "En actividad y estado podrás revisar la fecha de creación del proyecto y la fecha de su última actualización o exportación."
            ]
        }
    },

    general:
    {
        title: "General",
        intro: "Configuración general e identidad básica del proyecto.",

        website:
        {
            title: "Sitio web",
            paragraphs:
            [
                "Aquí podrás definir el nombre de la web, el favicon y los prefijos y sufijos para los títulos de las páginas. Por ejemplo, si estableces el prefijo 'WebForge | ', todos los títulos seguirán el formato 'WebForge | Home'."
            ]
        },

        config:
        {
            title: "Configuración de la web",
            paragraphs:
            [
                "Aquí podrás establecer los valores por defecto del sitio: ancho máximo, padding del body, fondo y tipografías principal y secundaria.",
                "Estos valores actúan como base inicial, pero podrás modificarlos más adelante en el editor sin problemas.",
                "El padding configurado aquí solo se aplica al body del documento y no afecta al padding interno del resto de componentes.",
                "La tipografía principal se usará por defecto para los títulos y la secundaria para los textos generales."
            ]
        },

        lang:
        {
            title: "Idiomas del proyecto",
            paragraphs:
            [
                "En este apartado puedes elegir los idiomas disponibles en tu proyecto. Deberás seleccionar un idioma principal (por defecto en inglés) y, opcionalmente, añadir idiomas secundarios.",
                "Todos los textos de la web se redactarán inicialmente en el idioma principal que hayas escogido.",
                "Si seleccionas más de un idioma (o marcas la opción correspondiente al exportar el proyecto), las traducciones se generarán en archivos separados dentro de la exportación."
            ]
        }
    },

    colors:
    {
        title: "Colores",
        intro: "En este apartado puedes configurar la paleta de colores y fondos de tu proyecto.",

        list:
        {
            title: "Lista de colores",
            paragraphs:
            [
                "Tendrás dos listas diferenciadas (fondos y colores) donde podrás añadir, modificar o eliminar elementos. Cada color puede incluir sus variantes de estado (normal, hover, active y disabled) y, si activas el modo oscuro, sus equivalentes para tema oscuro.",

                "En la lista de fondos podrás elegir entre un color sólido o una imagen. La imagen puede seleccionarse desde la galería de Media o subirse desde tu ordenador, en cuyo caso se guardará automáticamente en Media. Si eliges un color, también podrás definir su variante para el modo oscuro.",

                "En la lista de colores podrás configurar el color base, el estado hover (al pasar el cursor por encima), el estado active (al hacer clic) y el estado disabled (cuando el elemento está deshabilitado)."
            ]
        },

        add:
        {
            title: "Añadir color",
            paragraphs:
            [
                "Al pulsar el botón de añadir o modificar un color se abrirá una ventana emergente para configurar el color nuevo o seleccionado.",

                "En la parte izquierda de la ventana podrás asignarle un nombre e introducir los valores de color que prefieras. En la parte derecha dispondrás de varias paletas de referencia (colores básicos, colores de la plantilla y colores ya utilizados en tu proyecto) para seleccionarlos directamente."
            ]
        }
    },

    typo:
    {
        title: "Tipografía",
        intro: "Aquí puedes gestionar las tipografías disponibles en el proyecto.",

        list:
        {
            title: "Lista de tipografías",
            paragraphs:
            [
                "En este apartado verás una lista con todas las tipografías cargadas en el proyecto. Siempre habrá al menos una tipografía activa disponible."
            ]
        },

        add:
        {
            title: "Añadir tipografía",
            paragraphs:
            [
                "En esta ventana emergente podrás añadir cualquiera de las tipografías disponibles en el catálogo de WebForge o importar archivos de fuente desde tu ordenador."
            ]
        }
    },

    media:
    {
        title: "Media",
        intro: "Galería de imágenes del proyecto.",

        gallery:
        {
            title: "Galería de imágenes",
            paragraphs:
            [
                "Este apartado reúne todas las imágenes del proyecto: tanto las incluidas por defecto en WebForge como las que hayas subido tú."
            ]
        },

        add:
        {
            title: "Añadir imágenes",
            paragraphs:
            [
                "Podrás subir una o varias imágenes al mismo tiempo desde tu ordenador y configurar sus propiedades antes o después de añadirlas."
            ]
        },

        config:
        {
            title: "Editar imagen",
            paragraphs:
            [
                "Podrás ajustar el ancho, la altura, la rotación, el nombre y el título de cada imagen, además de recortarla según necesites."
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
                "Este apartado contiene todos los iconos del proyecto: los que vienen integrados en WebForge y los que hayas subido tú. Podrás utilizarlos como logotipos o iconos dentro del editor."
            ]
        },

        add:
        {
            title: "Añadir iconos",
            paragraphs:
            [
                "Podrás subir uno o varios iconos a la vez desde tu ordenador y ajustar sus datos básicos."
            ]
        },

        config:
        {
            title: "Editar icono",
            paragraphs:
            [
                "Podrás editar el nombre, el título y la rotación de cada icono."
            ]
        }
    },

    pages:
    {
        title: "Páginas",
        intro: "En este apartado puedes gestionar todas las páginas de tu proyecto.",

        list:
        {
            title: "Lista de páginas",
            paragraphs:
            [
                "Aquí verás todas las páginas creadas en tu proyecto (como Inicio, Contacto, etc.) junto con su ruta y estado.",
                "Desde esta lista podrás abrir cada página en el editor visual, duplicarla, modificar sus datos básicos (nombre, ruta URL, título y estructura asignada) o eliminarla."
            ]
        },

        add:
        {
            title: "Añadir página",
            paragraphs:
            [
                "Al crear una nueva página podrás partir de un lienzo en blanco o elegir una plantilla prediseñada para acelerar el diseño.",
                "Solo tendrás que indicar el nombre de la página, su ruta URL y, si lo deseas, asignarle un header y un footer existentes."
            ]
        }
    },

    layouts:
    {
        title: "Estructuras",
        intro: "En este apartado puedes gestionar todos los headers y footers del proyecto.",

        list:
        {
            title: "Lista de estructuras",
            paragraphs:
            [
                "Aquí se muestran todos los headers y footers disponibles en tu proyecto para reutilizarlos en distintas páginas.",
                "Podrás editar su diseño, duplicarlos para crear variantes o eliminarlos si ya no los necesitas."
            ]
        },

        add:
        {
            title: "Añadir estructura",
            paragraphs:
            [
                "Podrás crear un nuevo header o footer desde cero o partiendo de una plantilla base de WebForge, y personalizar su logotipo, enlaces de navegación y estilos en el editor."
            ]
        }
    },

    components:
    {
        title: "Componentes",
        intro: "En este apartado puedes gestionar todos los componentes reutilizables del proyecto.",

        list:
        {
            title: "Lista de componentes",
            paragraphs:
            [
                "Aquí encontrarás todos los componentes creados o importados en tu proyecto (tarjetas, banners, botones, bloques de contenido, etc.).",
                "Desde la lista podrás abrirlos para editarlos, duplicarlos o eliminarlos, manteniendo la coherencia visual en todas las páginas donde los utilices."
            ]
        },

        add:
        {
            title: "Añadir componente",
            paragraphs:
            [
                "Podrás diseñar un componente personalizado desde cero o tomar como base uno de los componentes prediseñados de WebForge para reutilizarlo en cualquier página o estructura."
            ]
        }
    },

    forms:
    {
        title: "Formularios",
        intro: "En este apartado puedes gestionar todos los formularios del proyecto.",

        list:
        {
            title: "Lista de formularios",
            paragraphs:
            [
                "Aquí se agrupan todos los formularios de tu web (contacto, suscripción, registro, etc.) para que puedas revisarlos, editarlos, duplicarlos o eliminarlos fácilmente."
            ]
        },

        add:
        {
            title: "Añadir formulario",
            paragraphs:
            [
                "Podrás crear un formulario nuevo desde cero o a partir de una plantilla base, configurando sus campos, etiquetas, validaciones y botón de envío antes de insertarlo en tus páginas."
            ]
        }
    },

    project:
    {
        title: "Proyecto",
        intro: "En este apartado están las opciones de gestión del proyecto: exportar el proyecto, exportar en JSON, importar o eliminar.",

        download: // Export project
        {
            title: "Exportar proyecto",
            paragraphs:
            [
                "Genera y descarga el código fuente completo de tu proyecto frontend listo para usar o desplegar, incluyendo las páginas, estilos, recursos multimedia y archivos de idiomas si corresponde.",
                "Cada vez que exportes el proyecto, su número de versión se incrementará automáticamente."
            ]
        },
        export:
        {
            title: "Exportar JSON",
            paragraphs:
            [
                "Descarga un archivo JSON con toda la configuración, estructura, estilos y contenido de tu proyecto. Es útil como copia de seguridad o para trasladar el proyecto a otro entorno."
            ]
        },

        import:
        {
            title: "Importar proyecto",
            paragraphs:
            [
                "Permite cargar un archivo JSON exportado previamente desde WebForge para restaurar un proyecto completo o continuar trabajando sobre una configuración guardada."
            ]
        },

        remove:
        {
            title: "Eliminar proyecto",
            paragraphs:
            [
                "Elimina de forma permanente el proyecto actual junto con todas sus páginas, estructuras, componentes, estilos y archivos asociados. Esta acción no se puede deshacer."
            ]
        }
    }
};

export const updates =
{
    title: "Actualizaciones"
};

export const stats =
{
    title: "Datos de la web",

    general: "General",
    quote: "Cuotas del proyecto (creados / max)",
    use: "Uso y limpieza (usados / creados)",
    state: "Actividad y estado",

    name: "Nombre del proyecto",
    tpl: "Plantilla base",
    version: "Versión del proyecto",

    pages: "Páginas",
    lay: "Estructuras",
    comp: "Componentes",
    form: "Formularios",
    col: "Colores",
    txt: "Tipografías",
    img: "Imagenes",
    icon: "Iconos",
    lang: "Idiomas",

    tot: "Elementos sin usar",

    start: "Fecha de creación",
    upd: "Fecha de actualización",
    exp: "Fecha de exportación",
    save: "Fecha de guardado",

    hour: "Mostrar horas y minutos"
};