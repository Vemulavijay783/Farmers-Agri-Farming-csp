const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');

router.get('/', async (req, res) => {
  try {
    const { category } = req.query;

    let query = { isActive: true };
    if (category && category !== 'All') {
      query.category = category;
    }

    const schemes = await Scheme.find(query).sort({ createdAt: -1 });

    if (schemes.length === 0) {
      return res.json([
        {
          id: '1',
          name: 'PM-KISAN Scheme',
          description: 'Direct income support of ₹6,000 per year to all farmer families',
          category: 'Subsidy',
          deadline: '31 March 2026',
          amount: '6000',
          eligibility: [
            'All landholding farmer families',
            'Small and marginal farmers',
            'Valid Aadhaar card required'
          ],
          benefits: 'Financial assistance of ₹2,000 in three equal instalments directly to bank accounts'
        },
        {
          id: '2',
          name: 'Pradhan Mantri Fasal Bima Yojana',
          description: 'Crop insurance scheme providing financial support to farmers',
          category: 'Insurance',
          deadline: '15 June 2026',
          amount: null,
          eligibility: [
            'All farmers growing notified crops',
            'Sharecroppers and tenant farmers',
            'Valid crop insurance premium payment'
          ],
          benefits: 'Comprehensive risk insurance covering yield losses due to non-preventable natural risks'
        },
        {
          id: '3',
          name: 'Kisan Credit Card',
          description: 'Credit facility for farmers at subsidized interest rates',
          category: 'Loan',
          deadline: 'Ongoing',
          amount: '300000',
          eligibility: [
            'Farmers (individual/joint)',
            'Tenant farmers and sharecroppers',
            'Self Help Groups'
          ],
          benefits: 'Short-term credit needs for cultivation and post-harvest expenses at 4% interest rate'
        }
      ]);
    }

    res.json(schemes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching schemes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    res.json(scheme);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching scheme details' });
  }
});

router.post('/', async (req, res) => {
  try {
    const scheme = new Scheme(req.body);
    await scheme.save();
    res.status(201).json(scheme);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating scheme' });
  }
});

module.exports = router;
