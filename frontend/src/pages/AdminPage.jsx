import React, { useState, useEffect } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Typography,
  Box,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Card,
  CardContent,
  CircularProgress,
} from '@mui/material';
import { articlesAPI } from '../services/api';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import VisibilityIcon from '@mui/icons-material/Visibility';

const AdminPage = () => {
  const [pendingArticles, setPendingArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [reviewDialog, setReviewDialog] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPendingArticles();
  }, []);

  const loadPendingArticles = async () => {
    try {
      setLoading(true);
      // 使用现有的搜索方法，添加 status 参数
      const articles = await articlesAPI.getArticles({ status: 'pending' });
      setPendingArticles(articles);
      setError('');
    } catch (error) {
      console.error('加载待审核文章失败:', error);
      setError('加载文章失败: ' + (error.message || '未知错误'));
    } finally {
      setLoading(false);
    }
  };

  const handleReview = (article) => {
    setSelectedArticle(article);
    setReviewDialog(true);
    setReviewNotes('');
  };

  const handleApprove = async () => {
    try {
      await articlesAPI.updateStatus(selectedArticle._id, 'approved', reviewNotes);
      setMessage('✅ 文章审核通过');
      setReviewDialog(false);
      loadPendingArticles();
    } catch (error) {
      setMessage('❌ 审核操作失败: ' + (error.message || '未知错误'));
    }
  };

  const handleReject = async () => {
    try {
      await articlesAPI.updateStatus(selectedArticle._id, 'rejected', reviewNotes);
      setMessage('✅ 文章已拒绝');
      setReviewDialog(false);
      loadPendingArticles();
    } catch (error) {
      setMessage('❌ 操作失败: ' + (error.message || '未知错误'));
    }
  };

  const getEvidenceColor = (result) => {
    switch (result) {
      case 'agree': return 'success';
      case 'disagree': return 'error';
      case 'mixed': return 'warning';
      default: return 'default';
    }
  };

  const getEvidenceText = (result) => {
    switch (result) {
      case 'agree': return '支持';
      case 'disagree': return '反对';
      case 'mixed': return '混合';
      default: return '中性';
    }
  };

  // 如果加载中显示加载状态
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1200, margin: '0 auto', p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
        文章审核管理
      </Typography>

      {message && (
        <Alert 
          severity={message.includes('✅') ? 'success' : 'error'} 
          sx={{ mb: 3 }}
          onClose={() => setMessage('')}
        >
          {message}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            待审核文章 ({pendingArticles.length})
          </Typography>

          {pendingArticles.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <CheckCircleIcon sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                暂无待审核文章
              </Typography>
              <Typography variant="body2" color="text.secondary">
                所有文章都已审核完成
              </Typography>
            </Box>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>标题</TableCell>
                    <TableCell>作者</TableCell>
                    <TableCell>年份</TableCell>
                    <TableCell>实践</TableCell>
                    <TableCell>主张</TableCell>
                    <TableCell>证据结果</TableCell>
                    <TableCell>研究类型</TableCell>
                    <TableCell>操作</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pendingArticles.map((article) => (
                    <TableRow key={article._id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {article.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {article.journal}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {article.authors?.join(', ')}
                        </Typography>
                      </TableCell>
                      <TableCell>{article.year}</TableCell>
                      <TableCell>
                        <Chip label={article.sePractice} size="small" color="primary" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {article.claim}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={getEvidenceText(article.evidenceResult)}
                          color={getEvidenceColor(article.evidenceResult)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip label={article.researchType} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<VisibilityIcon />}
                            onClick={() => handleReview(article)}
                          >
                            审核
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* 审核对话框 */}
      <Dialog open={reviewDialog} onClose={() => setReviewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          审核文章
        </DialogTitle>
        <DialogContent>
          {selectedArticle && (
            <>
              <Typography variant="h6" gutterBottom>
                {selectedArticle.title}
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  <strong>作者:</strong> {selectedArticle.authors?.join(', ')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>期刊:</strong> {selectedArticle.journal} ({selectedArticle.year})
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>DOI:</strong> {selectedArticle.doi}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>实践:</strong> {selectedArticle.sePractice}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>主张:</strong> {selectedArticle.claim}
                </Typography>
              </Box>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="审核意见（可选）"
                value={reviewNotes}
                onChange={(e) => setReviewNotes(e.target.value)}
                placeholder="请输入审核意见..."
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialog(false)}>取消</Button>
          <Button 
            onClick={handleReject}
            color="error"
            startIcon={<CancelIcon />}
          >
            拒绝
          </Button>
          <Button 
            onClick={handleApprove}
            color="success"
            variant="contained"
            startIcon={<CheckCircleIcon />}
          >
            通过审核
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPage;