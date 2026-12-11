'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
function Brand({ name }) {
    if (name === 'other')
        return _jsxs("svg", { className: "calendar-brand", width: "36", height: "36", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", "aria-hidden": "true", children: [_jsx("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }), _jsx("path", { d: "M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" })] });
    return _jsx("img", { className: "calendar-brand", src: `https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/webinar/assets/calendar/${name}.svg`, alt: "", width: "36", height: "36" });
}
export default function CalendarActions({ eventLink, email, resendToken, onAgain }) {
    const [downloading, setDownloading] = useState(false);
    const [downloadError, setDownloadError] = useState('');
    const [resending, setResending] = useState(false);
    const [resendMessage, setResendMessage] = useState('');
    const [resendError, setResendError] = useState(false);
    const [cooldown, setCooldown] = useState(0);
    const downloadBusy = useRef(false);
    const resendBusy = useRef(false);
    useEffect(() => { setCooldown(0); setResendMessage(''); setDownloadError(''); }, [email, resendToken]);
    useEffect(() => {
        if (!cooldown)
            return;
        const timer = setTimeout(() => setCooldown(value => Math.max(0, value - 1)), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);
    let googleLink = eventLink;
    if (eventLink && email) {
        const url = new URL(eventLink);
        url.searchParams.set('authuser', email);
        googleLink = url.href;
    }
    async function downloadCalendar() {
        if (downloadBusy.current)
            return;
        downloadBusy.current = true;
        setDownloading(true);
        setDownloadError('');
        try {
            const response = await fetch('/api/calendar', { signal: AbortSignal.timeout(30000) });
            if (!response.ok || !response.headers.get('content-type')?.startsWith('text/calendar'))
                throw new Error();
            const url = URL.createObjectURL(await response.blob());
            const link = document.createElement('a');
            link.href = url;
            link.download = 'webinar-michigan.ics';
            document.body.append(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 10000);
        }
        catch {
            setDownloadError('Não foi possível baixar o evento. Tente novamente ou use o convite recebido por e-mail.');
        }
        finally {
            downloadBusy.current = false;
            setDownloading(false);
        }
    }
    async function resend() {
        if (resendBusy.current || cooldown)
            return;
        resendBusy.current = true;
        setResending(true);
        setResendMessage('');
        setResendError(false);
        try {
            const response = await fetch('/api/registration/resend', {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: resendToken }),
                signal: AbortSignal.timeout(50000),
            });
            const result = await response.json();
            if (result.retryAfter)
                setCooldown(result.retryAfter);
            if (!response.ok || !result.ok) {
                setResendError(true);
                setResendMessage(result.error || 'Não foi possível reenviar agora. Tente novamente em instantes.');
                return;
            }
            setResendMessage(`Convite reenviado para ${email}. Confira também a pasta de spam.`);
        }
        catch {
            setResendError(true);
            setResendMessage('Não foi possível verificar o envio. Aguarde um minuto e tente novamente.');
        }
        finally {
            resendBusy.current = false;
            setResending(false);
        }
    }
    return _jsxs("div", { className: "calendar-actions", children: [_jsxs("div", { className: "calendar-actions-heading", children: [_jsx("span", { className: "calendar-actions-label", id: "calendar-options-label", children: "Adicionar \u00E0 minha agenda" }), _jsx("span", { className: "calendar-actions-rule", "aria-hidden": "true" })] }), _jsxs("div", { className: "calendar-options", role: "group", "aria-labelledby": "calendar-options-label", "aria-describedby": "calendar-confirmation-help", children: [googleLink && _jsxs("a", { className: "calendar-action", href: googleLink, target: "_blank", rel: "noopener noreferrer", children: [_jsx(Brand, { name: "googlecalendar" }), _jsx("strong", { children: "Google Agenda" })] }), _jsxs("button", { className: "calendar-action", type: "button", onClick: downloadCalendar, disabled: downloading, "aria-busy": downloading, "aria-label": downloading ? 'Outras agendas: preparando arquivo' : 'Outras agendas', children: [_jsx(Brand, { name: "other" }), _jsx("strong", { children: "Outras agendas" })] })] }), _jsx("p", { className: "calendar-help", id: "calendar-confirmation-help", children: "No Google, abra com o e-mail da inscri\u00E7\u00E3o. Nas outras agendas, abra o arquivo baixado para salvar a data." }), downloadError && _jsx("p", { className: "calendar-feedback is-error", role: "alert", children: downloadError }), _jsxs("div", { className: "calendar-secondary", children: [resendToken && _jsxs("button", { className: "calendar-text-action", type: "button", onClick: resend, disabled: resending || cooldown > 0, children: [_jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", "aria-hidden": "true", children: [_jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }), _jsx("path", { d: "m3 6 9 7 9-7" })] }), resending ? 'Reenviando…' : cooldown > 60 ? 'Limite de reenvios atingido' : cooldown > 0 ? `Reenviar em ${cooldown}s` : 'Reenviar convite'] }), _jsxs("button", { className: "calendar-text-action calendar-again", type: "button", id: "again", onClick: onAgain, disabled: resending, children: ["Inscrever outra pessoa", _jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", "aria-hidden": "true", children: _jsx("path", { d: "M5 12h14m-5-5 5 5-5 5" }) })] })] }), resendMessage && _jsx("p", { className: `calendar-feedback${resendError ? ' is-error' : ''}`, role: resendError ? 'alert' : 'status', children: resendMessage })] });
}
