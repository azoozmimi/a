import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient-primary">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">الصفحة غير موجودة</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          الصفحة التي تبحث عنها غير متوفرة.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">حدث خطأ</h1>
        <p className="mt-2 text-sm text-muted-foreground">يرجى المحاولة مرة أخرى</p>
        <div className="mt-6">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      { title: "أبو نواف IPTV — أقوى اشتراك IPTV عربي وعالمي" },
      { name: "description", content: "أقوى اشتراك IPTV عربي وعالمي. جميع القنوات، المباريات، الأفلام، المسلسلات بجودة 4K بدون تقطيع. سيرفرات مستقرة ودعم فني 24/7." },
      { name: "keywords", content: "IPTV, اشتراك IPTV, ابو نواف, IPTV عربي, IPTV 4K, بث مباشر, مباريات, قنوات" },
      { name: "theme-color", content: "#0a0418" },
      { property: "og:title", content: "أبو نواف IPTV — أقوى اشتراك IPTV عربي وعالمي" },
      { property: "og:description", content: "أقوى اشتراك IPTV عربي وعالمي. جميع القنوات، المباريات، الأفلام، المسلسلات بجودة 4K بدون تقطيع. سيرفرات مستقرة ودعم فني 24/7." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "أبو نواف IPTV — أقوى اشتراك IPTV عربي وعالمي" },
      { name: "twitter:description", content: "أقوى اشتراك IPTV عربي وعالمي. جميع القنوات، المباريات، الأفلام، المسلسلات بجودة 4K بدون تقطيع. سيرفرات مستقرة ودعم فني 24/7." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e18435f8-6db8-4fa9-a0d4-8b5bcfa6999e/id-preview-d72cf139--e8f0c33b-da13-4c9f-b842-ee0c309c2d79.lovable.app-1778125472710.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e18435f8-6db8-4fa9-a0d4-8b5bcfa6999e/id-preview-d72cf139--e8f0c33b-da13-4c9f-b842-ee0c309c2d79.lovable.app-1778125472710.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Orbitron:wght@500;700;900&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
