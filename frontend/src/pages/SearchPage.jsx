import React, { useState, useEffect } from 'react';
import {
  Paper,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Rating,
  Box,
  Chip,
  Alert,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material';
import { useArticles } from '../context/ArticlesContext';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

const SearchPage = () => {
  const {
    articles,
    practices,
    claims,
    loading,
    error,
    filters,
    setFilters,
    searchArticles,
    loadPractices,
    loadClaims,
    clearFilters,
    rateArticle,
  } = useArticles();

  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    loadPractices();
  }, []);

  useEffect(() => {
    if (localFilters.sePractice) {
      loadClaims(localFilters.sePractice);
    }
  }, [localFilters.sePractice]);

  const handleFilterChange = (field, value) => {
    const newFilters = { ...localFilters, [field]: value };
    setLocalFilters(newFilters);
    
    // 如果清除了实践选择，同时清空主张
    if (field === 'sePractice' && !value) {
      setLocalFilters({ ...newFilters, claim: '' });
    }
  };

  const handleSearch = async () => {
    setFilters(localFilters);
    await searchArticles(localFilters);
  };

  const handleClear = () => {
    const emptyFilters = {
      sePractice: '',
      claim: '',
      yearFrom: '',
      yearTo: '',
    };
    setLocalFilters(emptyFilters);
    setFilters(emptyFilters);
    searchArticles(emptyFilters);
  };

  const handleRate = async (articleId, newRating) => {
    try {
      await rateArticle(articleId, newRating);
    } catch (error) {
      console.error('Rating failed:', error);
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

  return (
    <Box sx={{ maxWidth: 1200, margin: '0 auto' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
        搜索实证证据
      </Typography>

      {/* 搜索卡片 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>软件工程实践</InputLabel>
                <Select
                  value={localFilters.sePractice}
                  label="软件工程实践"
                  onChange={(e) => handleFilterChange('sePractice', e.target.value)}
                >
                  <MenuItem value="">全部</MenuItem>
                  {practices.map((practice) => (
                    <MenuItem key={practice} value={practice}>
                      {practice}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={3}>
              <FormControl fullWidth disabled={!localFilters.sePractice}>
                <InputLabel>相关主张</InputLabel>
                <Select
                  value={localFilters.claim}
                  label="相关主张"
                  onChange={(e) => handleFilterChange('claim', e.target.value)}
                >
                  <MenuItem value="">全部</MenuItem>
                  {claims.map((claim) => (
                    <MenuItem key={claim} value={claim}>
                      {claim}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="起始年份"
                type="number"
                value={localFilters.yearFrom}
                onChange={(e) => handleFilterChange('yearFrom', e.target.value)}
                placeholder="2000"
              />
            </Grid>
            
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="结束年份"
                type="number"
                value={localFilters.yearTo}
                onChange={(e) => handleFilterChange('yearTo', e.target.value)}
                placeholder="2024"
              />
            </Grid>
            
            <Grid item xs={12} md={2}>
              <Box sx={{ display: 'flex', gap: 1, height: '100%', alignItems: 'center' }}>
                <Button
                  variant="contained"
                  onClick={handleSearch}
                  startIcon={<SearchIcon />}
                  disabled={loading}
                  sx={{ flex: 1 }}
                >
                  搜索
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleClear}
                  startIcon={<ClearIcon />}
                >
                  清空
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* 错误提示 */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* 加载状态 */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {/* 结果统计 */}
      {!loading && articles.length > 0 && (
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          找到 {articles.length} 条相关证据
        </Typography>
      )}

      {/* 结果表格 */}
      {!loading && articles.length > 0 && (
        <TableContainer component={Paper} elevation={2}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow>
                <TableCell>标题</TableCell>
                <TableCell>作者</TableCell>
                <TableCell>年份</TableCell>
                <TableCell>实践</TableCell>
                <TableCell>主张</TableCell>
                <TableCell>证据结果</TableCell>
                <TableCell>研究类型</TableCell>
                <TableCell>用户评分</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {articles.map((article) => (
                <TableRow 
                  key={article._id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  hover
                >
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
                    <Chip 
                      label={article.sePractice} 
                      size="small" 
                      color="primary" 
                      variant="outlined"
                    />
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
                    <Chip 
                      label={article.researchType} 
                      size="small" 
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating
                        value={article.rating}
                        onChange={(event, newValue) => {
                          handleRate(article._id, newValue);
                        }}
                        size="small"
                      />
                      <Typography variant="body2" color="text.secondary">
                        ({article.ratingCount})
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* 无结果提示 */}
      {!loading && articles.length === 0 && !error && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <SearchIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              没有找到相关证据
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              尝试调整搜索条件或提交新的研究文章
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default SearchPage;