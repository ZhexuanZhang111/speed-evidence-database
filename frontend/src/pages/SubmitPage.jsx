import React, { useState } from 'react';
import {
  Paper,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Typography,
  Box,
  Alert,
  Card,
  CardContent,
  Chip,
  FormHelperText,
} from '@mui/material';
import { useArticles } from '../context/ArticlesContext';
import SendIcon from '@mui/icons-material/Send';
import ClearIcon from '@mui/icons-material/Clear';

const SubmitPage = () => {
  const { loading, error, submitArticle } = useArticles();

  const [formData, setFormData] = useState({
    title: '',
    authors: '',
    year: new Date().getFullYear(),
    journal: '',
    volume: '',
    issue: '',
    pages: '',
    doi: '',
    sePractice: '',
    claim: '',
    evidenceResult: 'neutral',
    researchType: '',
    participantTypes: '',
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleAuthorsChange = (event) => {
    setFormData(prev => ({
      ...prev,
      authors: event.target.value
    }));
  };

  const handleParticipantTypesChange = (event) => {
    setFormData(prev => ({
      ...prev,
      participantTypes: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // 处理作者数组
      const authorsArray = formData.authors.split(',').map(author => author.trim()).filter(author => author);
      
      // 处理参与者类型数组
      const participantTypesArray = formData.participantTypes 
        ? formData.participantTypes.split(',').map(type => type.trim()).filter(type => type)
        : undefined;

      const submissionData = {
        ...formData,
        authors: authorsArray,
        participantTypes: participantTypesArray,
        year: parseInt(formData.year),
      };

      await submitArticle(submissionData);
      setSuccess(true);
      setFormData({
        title: '',
        authors: '',
        year: new Date().getFullYear(),
        journal: '',
        volume: '',
        issue: '',
        pages: '',
        doi: '',
        sePractice: '',
        claim: '',
        evidenceResult: 'neutral',
        researchType: '',
        participantTypes: '',
      });
      
      // 3秒后隐藏成功消息
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Submission failed:', error);
    }
  };

  const handleClear = () => {
    setFormData({
      title: '',
      authors: '',
      year: new Date().getFullYear(),
      journal: '',
      volume: '',
      issue: '',
      pages: '',
      doi: '',
      sePractice: '',
      claim: '',
      evidenceResult: 'neutral',
      researchType: '',
      participantTypes: '',
    });
  };

  const sePractices = [
    'TDD', 'BDD', 'Agile', 'Scrum', 'CI/CD', 'Code Review', 'Pair Programming', 'Mob Programming'
  ];

  const researchTypes = [
    'case study', 'experiment', 'survey', 'systematic review', 'meta-analysis'
  ];

  const evidenceResults = [
    { value: 'agree', label: '支持主张' },
    { value: 'disagree', label: '反对主张' },
    { value: 'mixed', label: '混合结果' },
    { value: 'neutral', label: '中性结果' },
  ];

  return (
    <Box sx={{ maxWidth: 800, margin: '0 auto' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 600 }}>
        提交研究文章
      </Typography>

      <Card>
        <CardContent>
          {/* 成功提示 */}
          {success && (
            <Alert severity="success" sx={{ mb: 3 }}>
              文章提交成功！等待审核。
            </Alert>
          )}

          {/* 错误提示 */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              {/* 基本信息 */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom color="primary">
                  文章基本信息
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="文章标题"
                  value={formData.title}
                  onChange={handleChange('title')}
                  required
                  helperText="请输入完整的文章标题"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="作者"
                  value={formData.authors}
                  onChange={handleAuthorsChange}
                  required
                  helperText="多个作者请用逗号分隔，例如：John Doe, Jane Smith"
                  placeholder="John Doe, Jane Smith"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="出版年份"
                  type="number"
                  value={formData.year}
                  onChange={handleChange('year')}
                  required
                  inputProps={{ min: 1900, max: new Date().getFullYear() }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="期刊/会议名称"
                  value={formData.journal}
                  onChange={handleChange('journal')}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="卷号"
                  value={formData.volume}
                  onChange={handleChange('volume')}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="期号"
                  value={formData.issue}
                  onChange={handleChange('issue')}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="页码"
                  value={formData.pages}
                  onChange={handleChange('pages')}
                  placeholder="123-145"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="DOI"
                  value={formData.doi}
                  onChange={handleChange('doi')}
                  required
                  helperText="文章的DOI标识符"
                  placeholder="10.1007/s10664-023-12345-6"
                />
              </Grid>

              {/* 研究内容 */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                  研究内容
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>软件工程实践</InputLabel>
                  <Select
                    value={formData.sePractice}
                    label="软件工程实践"
                    onChange={handleChange('sePractice')}
                  >
                    {sePractices.map((practice) => (
                      <MenuItem key={practice} value={practice}>
                        {practice}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="相关主张"
                  value={formData.claim}
                  onChange={handleChange('claim')}
                  required
                  helperText="例如：improves code quality, reduces bugs"
                  placeholder="improves code quality"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>证据结果</InputLabel>
                  <Select
                    value={formData.evidenceResult}
                    label="证据结果"
                    onChange={handleChange('evidenceResult')}
                  >
                    {evidenceResults.map((result) => (
                      <MenuItem key={result.value} value={result.value}>
                        {result.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>研究类型</InputLabel>
                  <Select
                    value={formData.researchType}
                    label="研究类型"
                    onChange={handleChange('researchType')}
                  >
                    {researchTypes.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="参与者类型"
                  value={formData.participantTypes}
                  onChange={handleParticipantTypesChange}
                  helperText="多个类型请用逗号分隔，例如：students, professionals"
                  placeholder="students, professionals"
                />
              </Grid>

              {/* 提交按钮 */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={handleClear}
                    startIcon={<ClearIcon />}
                    size="large"
                  >
                    清空
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    startIcon={<SendIcon />}
                    size="large"
                  >
                    {loading ? '提交中...' : '提交文章'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* 提交指南 */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            提交指南
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            • 请确保所有必填字段都已填写
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            • DOI 必须是唯一且有效的标识符
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            • 提交的文章将进入审核队列，审核通过后才会在搜索结果中显示
          </Typography>
          <Typography variant="body2" color="text.secondary">
            • 请准确描述研究结果，确保证据的真实性和可靠性
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SubmitPage;