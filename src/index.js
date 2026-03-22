const chaiClasses = {
    "chai-bg-white": "background : white;",
    "chai-bg-red": "background: red;",
    "chai-bg-black": "background : black;",
    "chai-bg-blue": "background : blue;",
    "chai-bg-orange": "background : orange;",
    "chai-bg-green": "background : green;",
    "chai-bg-teal": "background : teal;",
    "chai-bg-lemon": "background : lemon;",
    "chai-bg-yellow": "background : yellow;",
    "chai-bg-tomato": "background : tomato;",
    "chai-bg-pink": "background : pink;",
    "chai-bg-hotpink": "background : hotpink;",
    "chai-bg-gold": "background : gold;",
    "chai-bg-khaki": "background : khaki;",
    "chai-bg-brown": "background : brown;",
    "chai-bg-chocolate": "background : chocolate;",
    "chai-bg-saddlebrown": "background : saddlebrown;",
    "chai-bg-limegreen": "background : limegreen;",
    "chai-bg-seagreen": "background : seagreen;",
    "chai-bg-darkblue": "background : darkblue;",
    "chai-bg-skyblue": "background : skyblue;",
    "chai-bg-turquoise": "background : turquoise;",
    "chai-bg-violet": "background : violet;",
    "chai-bg-purple": "background : purple;",
    "chai-bg-indigo": "background : indigo;",
    "chai-bg-gray": "background : gray;",
    "chai-bg-darkgray": "background : darkgray;",
    "chai-bg-lightgray": "background : lightgray;",

    "chai-h-full": "height : 100vh;",
    "chai-w-full": "width : 100vh;",

    "chai-p-1": "padding : 8px",
    "chai-p-2": "padding : 16px",
    "chai-p-3": "padding : 24px",
    "chai-p-4": "padding : 32px",
    "chai-p-5": "padding : 40px",
    "chai-p-6": "padding : 48px",
    "chai-p-7": "padding : 56px",
    "chai-p-8": "padding : 64px",
    "chai-p-9": "padding : 72px",
    "chai-p-10": "padding : 80px",

    "chai-pt-1": "padding-top : 8px",
    "chai-pt-2": "padding-top : 16px",
    "chai-pt-3": "padding-top : 24px",
    "chai-pt-4": "padding-top : 32px",
    "chai-pt-5": "padding-top : 40px",
    "chai-pt-6": "padding-top : 48px",
    "chai-pt-7": "padding-top : 56px",
    "chai-pt-8": "padding-top : 64px",
    "chai-pt-9": "padding-top : 72px",
    "chai-pt-10": "padding-top : 80px",

    "chai-pb-1": "padding-bottom : 8px",
    "chai-pb-2": "padding-bottom : 16px",
    "chai-pb-3": "padding-bottom : 24px",
    "chai-pb-4": "padding-bottom : 32px",
    "chai-pb-5": "padding-bottom : 40px",
    "chai-pb-6": "padding-bottom : 48px",
    "chai-pb-7": "padding-bottom : 56px",
    "chai-pb-8": "padding-bottom : 64px",
    "chai-pb-9": "padding-bottom : 72px",
    "chai-pb-10": "padding-bottom : 80px",

    "chai-pl-1": "padding-left : 8px",
    "chai-pl-2": "padding-left : 16px",
    "chai-pl-3": "padding-left : 24px",
    "chai-pl-4": "padding-left : 32px",
    "chai-pl-5": "padding-left : 40px",
    "chai-pl-6": "padding-left : 48px",
    "chai-pl-7": "padding-left : 56px",
    "chai-pl-8": "padding-left : 64px",
    "chai-pl-9": "padding-left : 72px",
    "chai-pl-10": "padding-left : 80px",

    "chai-pr-1": "padding-right : 8px",
    "chai-pr-2": "padding-right : 16px",
    "chai-pr-3": "padding-right : 24px",
    "chai-pr-4": "padding-right : 32px",
    "chai-pr-5": "padding-right : 40px",
    "chai-pr-6": "padding-right : 48px",
    "chai-pr-7": "padding-right : 56px",
    "chai-pr-8": "padding-right : 64px",
    "chai-pr-9": "padding-right : 72px",
    "chai-pr-10": "padding-right : 80px",

    "chai-m-1": "margin : 8px",
    "chai-m-2": "margin : 16px",
    "chai-m-3": "margin : 24px",
    "chai-m-4": "margin : 32px",
    "chai-m-5": "margin : 40px",
    "chai-m-6": "margin : 48px",
    "chai-m-7": "margin : 56px",
    "chai-m-8": "margin : 64px",
    "chai-m-9": "margin : 72px",
    "chai-m-10": "margin : 80px",

    "chai-mt-1": "margin-top : 8px",
    "chai-mt-2": "margin-top : 16px",
    "chai-mt-3": "margin-top : 24px",
    "chai-mt-4": "margin-top : 32px",
    "chai-mt-5": "margin-top : 40px",
    "chai-mt-6": "margin-top : 48px",
    "chai-mt-7": "margin-top : 56px",
    "chai-mt-8": "margin-top : 64px",
    "chai-mt-9": "margin-top : 72px",
    "chai-mt-10": "margin-top : 80px",

    "chai-mb-1": "margin-bottom : 8px",
    "chai-mb-2": "margin-bottom : 16px",
    "chai-mb-3": "margin-bottom : 24px",
    "chai-mb-4": "margin-bottom : 32px",
    "chai-mb-5": "margin-bottom : 40px",
    "chai-mb-6": "margin-bottom : 48px",
    "chai-mb-7": "margin-bottom : 56px",
    "chai-mb-8": "margin-bottom : 64px",
    "chai-mb-9": "margin-bottom : 72px",
    "chai-mb-10": "margin-bottom : 80px",

    "chai-ml-1": "margin-left : 8px",
    "chai-ml-2": "margin-left : 16px",
    "chai-ml-3": "margin-left : 24px",
    "chai-ml-4": "margin-left : 32px",
    "chai-ml-5": "margin-left : 40px",
    "chai-ml-6": "margin-left : 48px",
    "chai-ml-7": "margin-left : 56px",
    "chai-ml-8": "margin-left : 64px",
    "chai-ml-9": "margin-left : 72px",
    "chai-ml-10": "margin-left : 80px",

    "chai-mr-1": "margin-right : 8px",
    "chai-mr-2": "margin-right : 16px",
    "chai-mr-3": "margin-right : 24px",
    "chai-mr-4": "margin-right : 32px",
    "chai-mr-5": "margin-right : 40px",
    "chai-mr-6": "margin-right : 48px",
    "chai-mr-7": "margin-right : 56px",
    "chai-mr-8": "margin-right : 64px",
    "chai-mr-9": "margin-right : 72px",
    "chai-mr-10": "margin-right : 80px",

    "chai-text-white": "color : white",
    "chai-text-red": "color: red;",
    "chai-text-black": "color : black;",
    "chai-text-blue": "color : blue;",
    "chai-text-orange": "color : orange;",
    "chai-text-green": "color : green;",
    "chai-text-teal": "color : teal;",
    "chai-text-lemon": "color : lemon;",
    "chai-text-yellow": "color : yellow;",
    "chai-text-tomato": "color : tomato;",
    "chai-text-pink": "color : pink;",
    "chai-text-hotpink": "color : hotpink;",
    "chai-text-gold": "color : gold;",
    "chai-text-khaki": "color : khaki;",
    "chai-text-brown": "color : brown;",
    "chai-text-chocolate": "color : chocolate;",
    "chai-text-saddlebrown": "color : saddlebrown;",
    "chai-text-limegreen": "color : limegreen;",
    "chai-text-seagreen": "color : seagreen;",
    "chai-text-darkblue": "color : darkblue;",
    "chai-text-skyblue": "color : skyblue;",
    "chai-text-turquoise": "color : turquoise;",
    "chai-text-violet": "color : violet;",
    "chai-text-purple": "color : purple;",
    "chai-text-indigo": "color : indigo;",
    "chai-text-gray": "color : gray;",
    "chai-text-darkgray": "color : darkgray;",
    "chai-text-lightgray": "color : lightgray;",

    "chai-flex": "display : flex;",
    "chai-flex-col": "flex-direction : column;",
    "chai-flex-row": "flex-direction : row;",
    "chai-justify-center": "justify-content : center;",
    "chai-justify-between": "justify-content : space-between;",
    "chai-justify-around": "justify-content : space-around;",
    "chai-justify-evenly": "justify-content : space-evenly;",
    "chai-justify-start": "justify-content : start;",
    "chai-justify-end": "justify-content : end;",

    "chai-items-center": "align-items : center;",
    "chai-items-start": "align-items : start;",
    "chai-items-end": "align-items : end;",

    "chai-rounded-sm": "border-radius: 4px;",
    "chai-rounded-md": "border-radius: 8px;",
    "chai-rounded-lg": "border-radius: 16px;",
    "chai-rounded-xl": "border-radius: 24px;",
    "chai-rounded-2xl": "border-radius: 32px;",
    "chai-rounded-full": "border-radius: 9999px;",
}

const chaistrap = () => {
    const elements = document.querySelectorAll('[class*="chai-"]');

    elements.forEach(el => {
        el.classList.forEach(cls => {

            if (chaiClasses[cls]) {

                chaiClasses[cls].split(";").forEach(item => {

                    if (!item.trim()) return;

                    const [property, value] = item.split(":");

                    if (property && value) {
                        const cleanedProp = property.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
                        el.style[cleanedProp] = value.trim();
                    }

                });
            }

        });
    });
};

export { chaistrap };


