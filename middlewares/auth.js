
const protegerRotasAdmin = (req, res, next) => {
    // 1. Obter o token do cabeçalho da requisição
    const authHeader = req.headers.authorization;
    
    // Formato esperado: "Bearer [TOKEN]"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).send({ mensagem: 'Acesso negado. Token não fornecido ou formato inválido.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // 2. Verificar o token
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // 3. Adicionar as informações do admin logado ao request
        req.id_adm = decoded.id_adm;
        req.adminEmail = decoded.email;
        
        // 4. Continuar para o próximo middleware ou controller
        next();

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).send({ mensagem: 'Token expirado.' });
        }
        return res.status(401).send({ mensagem: 'Token inválido.' });
    }
};

export { protegerRotasAdmin };