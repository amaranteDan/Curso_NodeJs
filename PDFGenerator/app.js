import * as http from 'http';
import * as fs from 'fs';
import puppeteer from 'puppeteer';

const server = http.createServer(async (req, res) => {
    // Verifica se o arquivo existe
    if (!fs.existsSync('./index.html')) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Arquivo index.html não encontrado!');
    }

    try {
        const html = fs.readFileSync('./index.html', 'utf8');
        console.log('HTML lido com sucesso');

        // Inicia o navegador
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        
        const page = await browser.newPage();
        
        // Define o conteúdo HTML
        await page.setContent(html, { waitUntil: 'networkidle0' });
        
        // Gera o PDF
        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true
        });
        
        await browser.close();
        
        console.log('PDF gerado com sucesso');
        res.writeHead(200, { 
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'inline; filename="documento.pdf"',
            'Content-Length': pdfBuffer.length
        });
        res.end(pdfBuffer);
        
    } catch(error) {
        console.error('Erro:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: error.message }));
    }
});

server.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000!');
    console.log('Acesse: http://localhost:3000');
});